// The digital edition of a case: every document and photo as an image, encrypted so the public site
// holds only locked files. The keys live in Supabase (fzk_case_keys) and fzk_case_open hands them to a valid code.
//   dist/play/<case>/data/<part>.json.bin   manifest (titles, hints, questions) per part, encrypted
//   dist/play/<case>/data/<part>-NN.bin     page and photo images, and videos (e1), encrypted
// Parts: e1 = envelope 1 (letter, files, statements, photos), e2 = envelope 2 (lab and the rest), sol = solution.
// Keys are made once and kept in mystery/.case-keys.json (not in git). Lose that file and the next build makes
// new keys: run the SQL it writes (out/case-keys.sql) in Supabase so codes open the new files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { webcrypto } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const b64 = (u8) => Buffer.from(u8).toString('base64');

export function caseKeys(here, caseId) {
  const file = join(here, '.case-keys.json');
  const all = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  if (!all[caseId]) {
    all[caseId] = Object.fromEntries(['e1', 'e2', 'sol'].map((p) => [p, b64(webcrypto.getRandomValues(new Uint8Array(32)))]));
    writeFileSync(file, JSON.stringify(all, null, 1));
    console.log(`  new keys for case ${caseId} → .case-keys.json (run out/case-keys.sql in Supabase)`);
  }
  return all;
}

async function seal(keyB64, bytes) {
  const key = await webcrypto.subtle.importKey('raw', Buffer.from(keyB64, 'base64'), 'AES-GCM', false, ['encrypt']);
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await webcrypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12);
  return out;
}

// parts: { e1: { pages: [{title, html}], photos: [{title, file}], data: {...} }, e2: {...}, sol: {...} }
export async function buildDigital({ browser, doc, here, out, dist, caseId, parts, scale = 1.6, withText = false }) {
  const keys = caseKeys(here, caseId)[caseId];
  const dir = join(dist, 'play', caseId, 'data');
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ deviceScaleFactor: scale, viewport: { width: 900, height: 900 } });
  const pg = await ctx.newPage();
  const tmp = join(out, '_dig.html');
  let total = 0;
  for (const [part, P] of Object.entries(parts)) {
    const manifest = { ...(P.data || {}), pages: [], photos: [], videos: [] };
    let n = 0;
    const put = async (bytes) => { const name = `${part}-${String(++n).padStart(2, '0')}.bin`; const s = await seal(keys[part], bytes); writeFileSync(join(dir, name), s); total += s.length; return name; };
    for (const { title, html } of P.pages || []) {
      writeFileSync(tmp, doc(html));
      await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      const secs = pg.locator('section.page');
      const count = await secs.count();
      for (let i = 0; i < count; i++) {
        const jpg = await secs.nth(i).screenshot({ type: 'jpeg', quality: 72 });
        const entry = { t: count > 1 ? `${title} (${i + 1})` : title, f: await put(jpg) };
        // withText: the page's words too, so the player can show them as large readable text on a phone.
        if (withText) entry.x = (await secs.nth(i).evaluate((el) => {
          // Letterhead, footer, drawings and photo plates are decoration: keep the words only.
          const c = el.cloneNode(true);
          c.querySelectorAll('.lh, .docfoot, svg, .plate, style, .tape').forEach((n) => n.remove());
          c.querySelectorAll('.ph-bar, .ph-back, .ph-av').forEach((n) => n.remove());
          c.querySelectorAll('.bub').forEach((n) => n.prepend(n.classList.contains('out') ? '⬅ مُرسلة: ' : '➡ واردة: '));
          c.style.cssText = 'position:absolute;left:-9999px;top:0;width:794px'; document.body.appendChild(c);
          const t = c.innerText; c.remove(); return t;
        })).replace(/\t+/g, '  ·  ').replace(/[ \u00a0]*\n[ \u00a0]*/g, '\n').replace(/:\n/g, ': ').replace(/\n{3,}/g, '\n\n').trim();
        manifest.pages.push(entry);
      }
    }
    for (const { title, file } of P.photos || []) {
      const jpg = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', 'scale=900:-2', '-q:v', '4', '-f', 'image2', '-c:v', 'mjpeg', '-'], { maxBuffer: 1 << 26 });
      manifest.photos.push({ t: title, f: await put(new Uint8Array(jpg)) });
    }
    // Videos: re-encoded small for phones (720p), then sealed like the pages.
    for (const { title, file } of P.videos || []) {
      const web = join(out, '_vid.mp4');
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', 'scale=720:-2', '-r', '30', '-c:v', 'libx264', '-crf', '27', '-preset', 'medium', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', web]);
      manifest.videos.push({ t: title, f: await put(new Uint8Array(readFileSync(web))) });
    }
    writeFileSync(join(dir, `${part}.json.bin`), await seal(keys[part], new TextEncoder().encode(JSON.stringify(manifest))));
  }
  await ctx.close();
  const sql = `-- Keys for the encrypted files of case ${caseId}. Run in Supabase → SQL Editor after a build that made new keys.\n` +
    Object.entries(keys).map(([p, k]) => `insert into public.fzk_case_keys (case_id, part, key_b64) values ('${caseId}', '${p}', '${k}') on conflict (case_id, part) do update set key_b64 = excluded.key_b64;`).join('\n') + '\n';
  writeFileSync(join(out, 'case-keys.sql'), sql);
  console.log(`  dist/play/${caseId}/data (${(total / 1048576).toFixed(1)} MB encrypted)`);
}
