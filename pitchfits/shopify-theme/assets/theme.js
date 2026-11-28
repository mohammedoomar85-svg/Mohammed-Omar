/* PitchFits Shopify theme */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = cents => ((window.PF && window.PF.moneyFormat) || "${{amount}}").replace(/\{\{\s*\w+\s*\}\}/, (cents / 100).toFixed(2));

  // announcement rotation
  const spans = $$(".announce span"); let ai = 0;
  if (spans.length > 1) setInterval(() => {
    spans[ai].className = "out"; const prev = ai; ai = (ai + 1) % spans.length; spans[ai].className = "on";
    setTimeout(() => { if (spans[prev].className === "out") spans[prev].className = ""; }, 500);
  }, 3800);

  let tt;
  const toast = msg => { const t = $(".toast"); if (!t) return; $("span", t).textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); };

  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); $("#" + o.dataset.open).classList.add("open"); }
    if (e.target.closest("[data-close]")) e.target.closest(".mnav").classList.remove("open");
    if (e.target.closest("[data-toggle-search]")) { $(".search-bar").classList.toggle("open"); $(".search-bar input").focus(); }
    const tf = e.target.closest("[data-team-filter]");
    if (tf) {
      e.preventDefault(); const team = tf.dataset.teamFilter;
      $$("[data-team-filter]").forEach(a => a.classList.toggle("on", a === tf));
      let n = 0;
      $$("#colGrid .card").forEach(c => { const show = !team || c.dataset.team === team; c.hidden = !show; if (show) n++; });
      const cnt = $("#count"); if (cnt) cnt.textContent = n + " product" + (n === 1 ? "" : "s");
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".mnav.open").forEach(x => x.classList.remove("open")); });

  // collection sort
  const sort = $("#sort");
  if (sort) sort.addEventListener("change", () => { const u = new URL(location.href); u.searchParams.set("sort_by", sort.value); location.href = u.toString(); });

  // product page
  const pj = $("#productJson"), form = $("#productForm");
  if (pj && form) {
    const product = JSON.parse(pj.textContent);
    const names = product.options.map(o => (typeof o === "string" ? o : o.name));
    const iSize = names.indexOf("Size"), iPrint = names.indexOf("Print");
    const checked = $("input[name=pf-print]:checked");
    let size = null, print = iPrint >= 0 && checked ? checked.value : null, qty = 1;
    const base = product.variants[0].price;

    // price difference shown on each print choice
    $$("[data-print-price]").forEach(el => {
      const v = product.variants.find(x => x.options[iPrint] === el.dataset.printPrice);
      if (!v) return;
      const diff = v.price - base;
      el.textContent = el.dataset.printPrice === "As Pictured" ? "Included" : diff > 0 ? "+" + money(diff) : "Same price";
    });

    const find = () => product.variants.find(v =>
      (iSize < 0 || v.options[iSize] === (size || v.options[iSize])) && (iPrint < 0 || v.options[iPrint] === print));

    const update = () => {
      const v = find(); if (!v) return;
      if (size || iSize < 0) $("#variantId").value = v.id;
      $("#price").textContent = money(v.price);
      const cmp = $("#compare");
      if (cmp) { cmp.hidden = !(v.compare_at_price > v.price); cmp.textContent = money(v.compare_at_price || 0); }
      const save = $("#save"); if (save) save.textContent = "SAVE " + money((v.compare_at_price || v.price) - v.price);
      const bp = $("#btnPrice"); if (bp) bp.textContent = money(v.price * qty);
      const custom = print === "Custom Name & Number";
      const cf = $("#custFields");
      if (cf) { cf.classList.toggle("on", custom); $$("input", cf).forEach(i => { i.disabled = !custom; i.required = custom; }); }
      const add = $("#addBtn"); if (add && size) add.disabled = !v.available;
    };

    form.addEventListener("click", e => {
      const s = e.target.closest("[data-size]");
      if (s) {
        size = s.dataset.size;
        $$("[data-size]").forEach(b => b.classList.toggle("on", b === s));
        const l = $("#sizeLbl"); l.textContent = size; l.style.color = "var(--ink)";
        update();
      }
      const pq = e.target.closest("[data-pq]");
      if (pq) { qty = Math.max(1, qty + Number(pq.dataset.pq)); $("#pq").textContent = qty; $("#qtyInput").value = qty; update(); }
    });
    form.addEventListener("change", e => { if (e.target.name === "pf-print") { print = e.target.value; update(); } });
    const num = $("#cNum"); if (num) num.addEventListener("input", () => { num.value = num.value.replace(/\D/g, ""); });
    const nm = $("#cName"); if (nm) nm.addEventListener("input", () => { nm.value = nm.value.toUpperCase(); });

    form.addEventListener("submit", e => {
      e.preventDefault();
      if (iSize >= 0 && !size) {
        toast("Please select a size");
        $(".sizes").animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], 300);
        return;
      }
      const root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || "/";
      fetch(root + "cart/add.js", { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(r => r.json().then(j => ({ ok: r.ok, j })))
        .then(({ ok, j }) => {
          if (!ok) { toast(j.description || "Couldn't add to cart"); return; }
          return fetch(root + "cart.js").then(r => r.json()).then(c => {
            $$(".cart-count").forEach(x => { x.textContent = c.item_count; });
            toast("Added to cart — size " + size);
          });
        })
        .catch(() => form.submit());
    });

    // gallery thumbnails
    $$("[data-view]").forEach(b => b.addEventListener("click", () => {
      $$("[data-view]").forEach(x => x.classList.toggle("on", x === b));
      $("#mainView").innerHTML = '<img class="photo" src="' + b.dataset.view + '" alt="">';
    }));
    update();
  }
})();
