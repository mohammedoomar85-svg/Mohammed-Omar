// Builds the Shopify product import file (shopify-products.csv) from assets/products.js.
// Run from the pitchfits folder:  node _src/shopify_csv.js
const fs = require("fs");
global.window = {};
require("../assets/products.js");
const { STORE, PRODUCTS } = window;

const IMG_BASE = "https://pitchfits.mohammedoomar85.workers.dev/";
const TYPE = { national: "National Teams", clubs: "Club Kits", "classic-clubs": "Classic Club Kits", "classic-national": "Classic National Kits" };
const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];
// Store sections (tags the theme reads). Add new clubs here.
const TEAM_LEAGUE = {
  "Real Madrid": "league-spain", "Barcelona": "league-spain", "Atletico Madrid": "league-spain",
  "Manchester United": "league-england", "Manchester City": "league-england", "Liverpool": "league-england", "Arsenal": "league-england", "Chelsea": "league-england", "Tottenham": "league-england",
  "Juventus": "league-italy", "AC Milan": "league-italy", "Inter Milan": "league-italy", "Napoli": "league-italy", "Roma": "league-italy",
  "Bayern Munich": "league-germany", "Borussia Dortmund": "league-germany",
  "Paris Saint-Germain": "league-france", "Marseille": "league-france",
  "Al Nassr": "league-arab", "Al Hilal": "league-arab", "Al Ittihad": "league-arab", "Al Ahli": "league-arab",
  "Santos": "league-other", "Inter Miami": "league-other"
};
const sectionOf = p => p.collections.includes("national") ? "national-new"
  : p.collections.includes("classic-national") ? "national-classic"
  : p.league || TEAM_LEAGUE[p.team] || "league-other";
const PRINTS = [
  { value: "As Pictured", add: 0, code: "AP" },
  { value: "No Name/Number", add: 0, code: "BL" },
  { value: "Custom Name & Number", add: STORE.customizationPrice, code: "CU" }
];
const COLS = ["Handle", "Title", "Body (HTML)", "Vendor", "Type", "Tags", "Published",
  "Option1 Name", "Option1 Value", "Option2 Name", "Option2 Value",
  "Variant SKU", "Variant Grams", "Variant Inventory Tracker", "Variant Inventory Policy", "Variant Fulfillment Service",
  "Variant Price", "Variant Compare At Price", "Variant Requires Shipping", "Variant Taxable", "Variant Weight Unit",
  "Image Src", "Image Position", "Image Alt Text", "Gift Card", "SEO Title", "SEO Description", "Status"];
const esc = v => { const s = v == null ? "" : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const rows = [COLS];
const row = o => rows.push(COLS.map(c => o[c] ?? ""));
const money = n => n.toFixed(2);

for (const p of PRODUCTS) {
  const type = TYPE[p.collections.find(c => TYPE[c])];
  const tags = [sectionOf(p), `season:${p.season}`, p.print && `print-name:${p.print.name}`, p.print && `print-number:${p.print.number}`,
    p.badge && `badge:${p.badge}`, p.collections.includes("new") && "new", p.team].filter(Boolean).join(", ");
  const shown = p.print ? `<p>Shown with <strong>${p.print.name} #${p.print.number}</strong>. Choose "As pictured" to get it exactly like the photos, a clean jersey with no name or number, or your own name and number.</p>` : "";
  const body = shown + ((p.details || []).length ? "<ul>" + p.details.map(d => `<li>${d}</li>`).join("") + "</ul>" : "");
  const seoDesc = `${p.name}${p.print ? ` — ${p.print.name} #${p.print.number}` : ""}. $${p.price} (was $${p.compareAt}). Delivered in 5–7 days across the USA.`;
  let first = true, i = 0;
  for (const pr of PRINTS) for (const s of SIZES) {
    const img = p.images[i];
    row({
      Handle: p.id, "Option1 Value": s, "Option2 Value": pr.value,
      "Variant SKU": `PF-${p.id}-${s}-${pr.code}`.toUpperCase(), "Variant Grams": 250, "Variant Inventory Tracker": "",
      "Variant Inventory Policy": "continue", "Variant Fulfillment Service": "manual",
      "Variant Price": money(p.price + pr.add), "Variant Compare At Price": p.compareAt ? money(p.compareAt + pr.add) : "",
      "Variant Requires Shipping": "TRUE", "Variant Taxable": "TRUE", "Variant Weight Unit": "g",
      ...(img ? { "Image Src": IMG_BASE + img, "Image Position": i + 1, "Image Alt Text": `${p.name} — ${i === 0 ? "front" : "back"}` } : {}),
      ...(first ? {
        Title: p.name, "Body (HTML)": body, Vendor: p.team, Type: type, Tags: tags, Published: "TRUE",
        "Option1 Name": "Size", "Option2 Name": "Print", "Gift Card": "FALSE",
        "SEO Title": `${p.name}${p.print ? " — " + p.print.name + " #" + p.print.number : ""} | PitchFits`, "SEO Description": seoDesc, Status: "active"
      } : {})
    });
    first = false; i++;
  }
}
fs.writeFileSync("shopify-products.csv", rows.map(r => r.map(esc).join(",")).join("\n") + "\n");
console.log(`${PRODUCTS.length} products, ${rows.length - 1} rows`);
