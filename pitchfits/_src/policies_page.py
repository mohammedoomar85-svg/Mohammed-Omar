"""Builds policies-copy.html: the four Shopify policies as plain text with Copy buttons,
for pasting into Shopify Settings > Policies from a phone. Run: python3 _src/policies_page.py"""
import html, importlib.util, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("pages", ROOT / "_src" / "pages.py")
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)

def to_text(body):
    t = re.sub(r"<form.*?</form>", "", body, flags=re.S)
    t = re.sub(r"<table.*?</table>", lambda mt: "\n".join(
        " | ".join(re.sub(r"<.*?>", "", c).strip() for c in re.findall(r"<t[hd]>(.*?)</t[hd]>", row))
        for row in re.findall(r"<tr>(.*?)</tr>", mt.group(0), flags=re.S)) + "\n", t, flags=re.S)
    t = re.sub(r"<h2>(.*?)</h2>", r"\n\n\1\n", t)
    t = re.sub(r"<li>", "• ", t)
    t = re.sub(r"</li>|</p>|</div>", "\n", t)
    t = re.sub(r"<.*?>", "", t)
    t = html.unescape(t)
    t = "\n".join(line.strip() for line in t.split("\n"))
    t = re.sub(r"\n{3,}", "\n\n", t)
    return t.strip()

ITEMS = [("Refund policy", "returns"), ("Privacy policy", "privacy"), ("Terms of service", "terms"), ("Shipping policy", "shipping")]
blocks = ""
for i, (label, slug) in enumerate(ITEMS):
    txt = to_text(m.PAGES[slug]["body"]).replace("contact.html", "the Contact page")
    blocks += f'''
<section class="pol">
  <div class="pol-head"><h2>{i + 1}. {label}</h2><button class="btn" data-copy="t{i}">Copy</button></div>
  <textarea id="t{i}" readonly rows="10">{html.escape(txt)}</textarea>
</section>'''

page = f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>PitchFits Policies</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="assets/styles.css">
<style>
  body {{ background: var(--mist); }}
  .box {{ max-width: 760px; margin: 0 auto; padding: 24px 16px 60px; }}
  .box h1 {{ font-family: var(--display); font-weight: 400; font-size: 40px; margin: 0 0 6px; }}
  .steps {{ background: #fff; border-radius: 14px; padding: 16px 20px; margin: 16px 0 24px; line-height: 1.8; }}
  .pol {{ background: #fff; border-radius: 14px; padding: 16px; margin-bottom: 16px; }}
  .pol-head {{ display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 10px; }}
  .pol h2 {{ margin: 0; font-size: 18px; direction: ltr; }}
  .pol .btn {{ padding: 10px 22px; }}
  .pol .btn.done {{ background: #0a7d3b; border-color: #0a7d3b; }}
  textarea {{ width: 100%; direction: ltr; text-align: left; font: 14px/1.5 var(--body); border: 1px solid var(--line); border-radius: 10px; padding: 12px; resize: vertical; }}
</style>
</head>
<body>
<div class="box">
  <h1>سياسات PitchFits</h1>
  <div class="steps">
    <b>الطريقة:</b><br>
    1. في Shopify افتح <b>Settings ← Policies</b>.<br>
    2. اضغط <b>Copy</b> تحت السياسة هنا.<br>
    3. افتح نفس الخانة في Shopify، والصق النص (اضغط مطولاً ← Paste)، واحفظ.<br>
    4. كرر للأربع سياسات.
  </div>
  {blocks}
</div>
<script>
document.addEventListener("click", e => {{
  const b = e.target.closest("[data-copy]"); if (!b) return;
  const t = document.getElementById(b.dataset.copy);
  const done = () => {{ b.textContent = "Copied ✓"; b.classList.add("done"); setTimeout(() => {{ b.textContent = "Copy"; b.classList.remove("done"); }}, 2000); }};
  const fallback = () => {{ t.focus(); t.select(); t.setSelectionRange(0, t.value.length); try {{ document.execCommand("copy"); done(); }} catch (err) {{}} }};
  if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(done, fallback); else fallback();
}});
</script>
</body>
</html>
'''
(ROOT / "policies-copy.html").write_text(page)
print("wrote policies-copy.html")
