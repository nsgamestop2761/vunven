/* =========================================================
   Vun Vén — giao diện dùng chung (header, footer, thẻ sản phẩm)
   ========================================================= */
const ICON = {
  search: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  heart: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20z"/></svg>',
  menu: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  mail: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  check: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  user: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  shield: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3z"/><path d="m8.5 12 2.5 2.5 4.5-5" stroke-linecap="round"/></svg>',
  book: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 21a2 2 0 0 1 2-2h13v2H6"/><path d="M9 7h6M9 11h6" stroke-linecap="round"/></svg>',
  tag: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
  /* biểu tượng đồng xu + 2 lá, không nền (bản đầy đủ: assets/favicon.svg) */
  leaf: '<svg viewBox="12 4 40 56" aria-hidden="true"><g transform="translate(32 29.5) scale(.72) translate(-32 -41)"><path d="M32 41C31 27 23.5 17.5 10 16C10.5 30 18.5 39.5 32 41Z" fill="#2B2200"/><path d="M32 41C32.5 24.5 40 13 55 10C55.5 26 47.5 38.5 32 41Z" fill="#8A5A00"/></g><path d="M17 42A15 15 0 1 0 47 42A15 15 0 1 0 17 42ZM30.64 49.2Q29.48 49.2 28.62 48.73Q27.76 48.26 27.18 47.47Q26.6 46.68 26.32 45.7Q26.04 44.72 26.04 43.7Q26.04 42.68 26.32 41.7Q26.6 40.72 27.18 39.93Q27.76 39.14 28.62 38.67Q29.48 38.2 30.64 38.2Q31.68 38.2 32.33 38.54Q32.98 38.88 33.31 39.23Q33.64 39.58 33.68 39.66H33.84V37.6H31.3V35.46H33.84V33.8H37.26V35.46H38.84V37.6H37.26V49H33.84V47.74H33.68Q33.64 47.82 33.31 48.18Q32.98 48.54 32.33 48.87Q31.68 49.2 30.64 49.2ZM31.72 46.46Q32.46 46.46 32.95 46.05Q33.44 45.64 33.69 45.01Q33.94 44.38 33.94 43.7Q33.94 43.02 33.69 42.39Q33.44 41.76 32.95 41.35Q32.46 40.94 31.72 40.94Q30.98 40.94 30.48 41.35Q29.98 41.76 29.74 42.39Q29.5 43.02 29.5 43.7Q29.5 44.38 29.74 45.01Q29.98 45.64 30.48 46.05Q30.98 46.46 31.72 46.46Z" fill="#2B2200" fill-rule="evenodd"/></svg>',
  scale: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-3 6a3 3 0 0 0 6 0L5 7zM19 7l-3 6a3 3 0 0 0 6 0l-3-6z"/></svg>',
  filter: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>'
};

/* ---------- helpers ---------- */
const fmt = n => n.toLocaleString("vi-VN") + "₫";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const imgSrc = name => /^https?:|\//.test(name) ? name : `assets/img/${name}.jpg`;
/* ảnh sản phẩm: có ảnh thật thì hiện, chưa có thì nói rõ */
const photoHTML = (p, attrs = "") => p.photo ? `<img src="${esc(imgSrc(p.photo))}" alt="${esc(p.name)}" ${attrs}>`
  : p.noPhoto ? `<span class="nophoto">${ICON.leaf}<small>Chưa có ảnh thật</small></span>`
  : `<img src="${imgSrc(p.img)}" alt="Ảnh minh hoạ: ${esc(p.name)}" ${attrs}><span class="illus">Ảnh minh hoạ</span>`;
/* món có nhiều phân loại: giá đang có là giá thấp nhất */
const priceHTML = p => `${p.range ? '<small class="from">Từ </small>' : ""}${fmt(p.price)}`;
const mfmt = n => n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0).replace(".", ",").replace(",0", "") + " triệu" : Math.round(n / 1000) + "k";
const kfmt = n => n >= 1000 ? (n / 1000).toFixed(1).replace(".", ",").replace(",0", "") + "k" : String(n);
const off = p => p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
const pop = p => p.sold || p.reviews || 0;
const rateLine = p => p.sold ? `<span>Đã bán <b>${kfmt(p.sold)}</b> trên ${SHOPS[p.bestShop] ? SHOPS[p.bestShop].name : "sàn"}</span>` : `${starHTML(p.rating)} <b>${p.rating}</b> <span>· ${kfmt(p.reviews)} đánh giá</span>`;
const starHTML = (r, cls = "") => `<span class="stars ${cls}" aria-label="${r} trên 5 sao"><i style="width:${r / 5 * 100}%"></i></span>`;
/* Giá tự động (assets/prices.js, do GitHub Actions cập nhật) đè lên giá nhập tay */
const LIVE = (typeof window !== "undefined" && window.LIVE_PRICES) || { items: {} };
const UPDATED_AT = LIVE.updatedAt ? (() => { const [d, t] = LIVE.updatedAt.split("T"); const [y, m, dd] = d.split("-"); return `${t.slice(0, 5)} ${dd}/${m}/${y}`; })() : PRICE_UPDATED;
PERSONAS.forEach(per => per.products.forEach(p => {
  const live = LIVE.items && LIVE.items[p.id];
  if (live) {
    p.prices = { ...(p.prices || {}) }; p.link = { ...(p.link || {}) };
    let maxOld = 0;
    for (const [k, v] of Object.entries(live)) { if (v.price) { p.prices[k] = v.price; p.live = true; } if (v.link) p.link[k] = v.link; if (v.old) maxOld = Math.max(maxOld, v.old); }
    if (maxOld) p.oldPrice = maxOld;
  }
  const offers = Object.entries(p.prices || {}).filter(([k, v]) => v && p.link && p.link[k]).sort((a, b) => a[1] - b[1]);
  p.offers = offers;
  if (offers.length) { p.price = offers[0][1]; p.bestShop = offers[0][0]; p.maxPrice = offers[offers.length - 1][1]; }
}));
/* Bật/tắt phần chưa có dữ liệu thật. Đổi thành true để hiện lại.
   - samples: sản phẩm chưa có link sàn thật (giá, sao, giá gốc là số mẫu)
   - reviews: 3 bài review minh hoạ
   - newsletter: ô đăng ký email (chưa nối dịch vụ lưu email)
   - homes, jobs: link Vun vén nhà, Kiếm thêm thu nhập ở menu và chân trang. Có tin thật thì đổi thành true. Trang chủ thì tự hiện lại khi có tin thật */
const SHOW = { samples: false, reviews: false, newsletter: false, homes: false, jobs: false, legal: true };
const isReal = p => Object.values(p.link || {}).some(u => /^https?:\/\//i.test(u));
if (!SHOW.samples) PERSONAS.forEach(per => { per.products = per.products.filter(isReal); });
/* món hết hàng nằm cuối nhóm */
PERSONAS.forEach(per => per.products.sort((x, y) => !!x.outOfStock - !!y.outOfStock));
const ALL = PERSONAS.flatMap(per => per.products.map(p => ({ ...p, persona: per.id })));
const productById = id => ALL.find(p => p.id === id);
const personaById = id => PERSONAS.find(p => p.id === id);
const reviewById = id => REVIEWS.find(r => r.id === id);
const shopsOf = p => Object.keys(SHOPS).filter(k => p.link && p.link[k]);
const mainHref = p => `san-pham?id=${p.id}`;
const isExternal = () => false;
const gap = p => (p.maxPrice || p.price) - p.price;
/* Chữ "so giá", "rẻ nhất" chỉ hiện khi món có giá thật từ 2 sàn trở lên */
const multi = p => p.offers.length > 1;
const CASHBACK = "https://hoantien.vunven.com";
const EXT = 'target="_blank" rel="nofollow sponsored noopener"';

/* ---------- saved (yêu thích) ---------- */
const Saved = {
  get() { try { return JSON.parse(localStorage.getItem("vv-saved") || "[]"); } catch { return []; } },
  set(a) { try { localStorage.setItem("vv-saved", JSON.stringify(a)); } catch {} },
  has(id) { return this.get().includes(id); },
  toggle(id) { const a = this.get(); const i = a.indexOf(id); i < 0 ? a.push(id) : a.splice(i, 1); this.set(a); return i < 0; }
};
function syncSavedCount() { document.querySelectorAll("[data-saved-count]").forEach(el => el.textContent = Saved.get().length || ""); }
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}
document.addEventListener("click", e => {
  const h = e.target.closest("[data-save]"); if (!h) return;
  e.preventDefault();
  const on = Saved.toggle(h.dataset.save);
  document.querySelectorAll(`[data-save="${h.dataset.save}"]`).forEach(x => { x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
  syncSavedCount();
  toast(on ? "Đã lưu vào mục yêu thích" : "Đã bỏ khỏi mục yêu thích");
});

/* ---------- product card ---------- */
function productCard(p) {
  const shops = shopsOf(p);
  const d = off(p);
  return `
  <article class="pcard">
    <a class="pimg" href="${mainHref(p)}" ${isExternal(p) ? EXT : ""}>
      ${photoHTML(p, 'loading="lazy" width="640" height="640"')}
      ${p.outOfStock ? `<span class="pbadge oos">Tạm hết hàng</span>` : p.badge ? `<span class="pbadge ${p.badge === "Bán chạy" ? "" : "alt"}">${esc(p.badge)}</span>` : ""}
      ${SHOW.reviews && p.review ? `<span class="rv-flag">${ICON.check.replace('class="i"', 'width="14" height="14"')} Có bài review</span>` : ""}
    </a>
    <button class="heart ${Saved.has(p.id) ? "on" : ""}" data-save="${p.id}" aria-pressed="${Saved.has(p.id)}" aria-label="Lưu ${esc(p.name)}">${ICON.heart}</button>
    <div class="pbody">
      <a class="ptitle" href="${mainHref(p)}" ${isExternal(p) ? EXT : ""}>${esc(p.name)}</a>
      <div class="rate">${rateLine(p)}</div>
      <div class="price"><b>${priceHTML(p)}</b>${p.oldPrice ? `<em>-${d}%</em><s>${fmt(p.oldPrice)}</s>` : ""}</div>
      ${p.oldPrice ? `<div class="save">Tiết kiệm ${mfmt(p.oldPrice - p.price)} so với giá gốc</div>` : ""}
      <div class="pmeta"><span>${p.offers.length > 1 ? "Rẻ nhất ở" : "Có trên"} <b>${SHOPS[p.bestShop].name}</b></span>${p.freeship ? `<span>·</span><span class="ship">Freeship</span>` : ""}</div>
      <a class="cmp-btn" href="${mainHref(p)}">${p.offers.length > 1 ? `${ICON.scale}So giá ${p.offers.length} sàn${gap(p) ? ` · chênh ${mfmt(gap(p))}` : ""}` : "Xem chi tiết"}</a>
    </div>
  </article>`;
}

/* ---------- bảng so giá ---------- */
function compareTable(p) {
  return `
  <div class="cmp-table">
    <div class="cmp-h"><b>${multi(p) ? ICON.scale : ICON.tag} ${p.offers.length > 1 ? `So giá ${p.offers.length} sàn` : "Giá hiện tại"}</b><span>${p.live ? `Cập nhật ${UPDATED_AT}` : `Giá nhập tay ${PRICE_UPDATED}`}</span></div>
    ${p.offers.map(([k, v], i) => `
    <a class="cmp-row ${i === 0 ? "best" : ""}" href="${esc(p.link[k])}" ${EXT}>
      <span class="sn">${SHOPS[k].name}${i === 0 && p.offers.length > 1 ? `<em>Rẻ nhất</em>` : ""}${p.notes && p.notes[k] ? `<small>${esc(p.notes[k])}</small>` : ""}</span>
      <span class="pr"><b>${v === p.price ? priceHTML(p) : fmt(v)}</b>${i ? `<small>đắt hơn ${mfmt(v - p.price)}</small>` : p.offers.length > 1 ? `<small>tiết kiệm tới ${mfmt(gap(p))}</small>` : ""}</span>
      <span class="go">Đến sàn ›</span>
    </a>`).join("")}
    <p class="cmp-note">Giá trên sàn đổi theo giờ và voucher — bấm vào để xem giá mới nhất trước khi đặt.</p>
  </div>`;
}

/* ---------- header & footer ---------- */
/* mục nhà, việc: ẩn khi mới có tin mẫu */
const hasReal = a => a.some(x => !x.mau);
const showHomes = () => SHOW.homes || typeof HOMES !== "undefined" && hasReal(HOMES), showJobs = () => SHOW.jobs || typeof JOBS !== "undefined" && hasReal(JOBS);
/* ---------- thanh trên và thanh dưới của trang chủ (kiểu ở assets/trang-chu.css) ---------- */
const NAV_ICON = {
  home: '<path d="m4 11 8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  back: '<path d="M5 8h14l1 12H4zM8.5 8V7a3.5 3.5 0 0 1 7 0v1"/>',
  thu: '<path d="M4 19h16M6 15l4-4 3 3 6-7M14.5 7H19v4.5"/>',
  kiem: '<path d="M4 11.5 11.5 4H19a1 1 0 0 1 1 1v7.500L12.5 20a1.4 1.4 0 0 1-2 0L4 13.500a1.4 1.4 0 0 1 0-2z"/><circle cx="15.8" cy="8.2" r="1.3"/>',
  blog: '<path d="M12 6.500C9.5 5 6.5 4.7 3.5 5.200v13c3-.5 6-.2 8.5 1.3 2.5-1.5 5.5-1.8 8.5-1.300v-13c-3-.5-6-.2-8.5 1.300zM12 6.500v13"/>'
};
function homeChrome() {
  /* [link, tên, biểu tượng], dùng chung cho menu trên và menu dưới */
  const MENU = [
    [CASHBACK, "Hoàn tiền", "back"],
    ...(showJobs() ? [["viec-lam", "Nguồn thu", "thu"]] : []),
    ["./#tiet-kiem", "Tiết kiệm", "kiem"],
    ["blog", "Blog", "blog"]
  ];
  const hdr = document.getElementById("site-header");
  hdr.className = "dau"; hdr.innerHTML = `
  <header>
    <a href="./" class="logo" aria-label="Vun Vén, về trang chủ"><img src="assets/logo.svg?v=20261223" alt="Vun Vén" width="266" height="64"></a>
    <div class="khung">
      <nav aria-label="Menu chính">${MENU.map(([h, n]) => `<a href="${h}">${n}</a>`).join("")}</nav>
      <form class="tim" action="tim-kiem" role="search">
        <label class="sr" for="q">Tìm sản phẩm, bài viết</label>
        <input id="q" name="q" type="search" placeholder="Tìm kiếm" autocomplete="off">
        <button type="submit" aria-label="Tìm">${ICON.search}</button>
      </form>
    </div>
    <a class="luu" href="tim-kiem?saved=1" aria-label="Đồ đã lưu">${ICON.heart}<span class="count" data-saved-count></span></a>
  </header>`;
  const nav = document.createElement("nav");
  nav.className = "duoi"; nav.setAttribute("aria-label", "Menu nhanh");
  nav.innerHTML = [["./", "Trang chủ", "home"], ...MENU].map(([h, n, i]) => `<a href="${h}"><svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICON[i]}</svg>${n}</a>`).join("");
  document.body.appendChild(nav);
}

function renderChrome() {
  const hdr = document.getElementById("site-header");
  if (document.body.dataset.page === "home") homeChrome();
  else if (hdr) hdr.innerHTML = `
  <div class="topbar"><b>Hoàn tiền · Deal</b> · Giá mua không đổi</div>
  <header class="hdr">
    <div class="wrap hdr-main" style="position:relative">
      <a href="./" class="logo"><img src="assets/logo.svg?v=20261223" alt="Vun Vén" width="266" height="64"></a>
      <nav class="mainnav" aria-label="Menu chính">
        <a href="${CASHBACK}">Hoàn tiền</a>
        ${showJobs() ? `<a href="viec-lam"${document.body.dataset.page === "jobs" ? ' class="on"' : ""}>Kiếm thêm thu nhập</a>` : ""}
        ${showHomes() ? `<a href="nha"${document.body.dataset.page === "homes" ? ' class="on"' : ""}>Vun vén nhà</a>` : ""}
        <a href="the-tin-dung"${document.body.dataset.page === "cards" ? ' class="on"' : ""}>Vun vén thẻ</a>
        <a href="blog"${["blog", "guide"].includes(document.body.dataset.page) ? ' class="on"' : ""}>Blog</a>
      </nav>
      <form class="search" action="tim-kiem" role="search">
        <label class="sr" for="q">Tìm sản phẩm, bài viết</label>
        <input id="q" name="q" placeholder="Tìm món đồ, bài viết…" autocomplete="off">
        <button type="submit" aria-label="Tìm">${ICON.search}<span>Tìm</span></button>
      </form>
      <nav class="hdr-act">
        <a href="tim-kiem?saved=1" aria-label="Đã lưu">${ICON.heart}<span class="lbl">Đã lưu</span><span class="count" data-saved-count></span></a>
        ${SHOW.newsletter ? `<a href="#nl" aria-label="Báo giá tốt">${ICON.mail}<span class="lbl">Báo giá tốt</span></a>` : ""}
      </nav>
    </div>
  </header>`;

  const ftr = document.getElementById("site-footer");
  if (ftr) ftr.innerHTML = `
  ${SHOW.newsletter ? `<section class="newsletter" id="nl">
    <div class="wrap"><div class="nl-box">
      <div><h2>Báo giá tốt, không dụ mua thêm</h2><p>Mỗi thứ Sáu một email: món đáng mua nào đang về giá tốt + một mẹo tiết kiệm. Không spam, huỷ lúc nào cũng được.</p></div>
      <form class="nl-form" id="nlForm"><input type="email" placeholder="Email của bạn" required aria-label="Email"><button>Đăng ký</button></form>
    </div></div>
  </section>` : ""}
  <footer class="ftr">
    <div class="wrap">
      <div class="fcols">
        <div><a href="./" class="logo"><img src="assets/logo.svg?v=20261223" alt="Vun Vén" width="266" height="64"></a><p class="about">Hoàn tiền và deal giá tốt, gọn một chỗ.</p></div>
        <div><h4>Mua sắm</h4><ul><li><a href="${CASHBACK}">Hoàn tiền</a></li><li><a href="${CASHBACK}/#deal">Mã giảm giá</a></li><li><a href="the-tin-dung">Vun vén thẻ</a></li></ul></div>
        <div><h4>Tính tiền</h4><ul><li><a href="tinh-tien-mua-xe">Tiền mua xe</a></li><li><a href="luong-gross-net">Lương gross và net</a></li><li><a href="khi-nao-mua-duoc-nha">Khi nào mua được nhà</a></li></ul></div>
        <div><h4>Đọc thêm</h4><ul><li><a href="blog">Blog</a></li><li><a href="blog/lich-sale-2027">Lịch sale 2027</a></li><li><a href="huong-dan-dat-trip-com">Hướng dẫn đặt Trip.com</a></li></ul></div>
        <div><h4>Của bạn</h4><ul><li><a href="tim-kiem?saved=1">Đồ đã lưu</a></li>${showJobs() ? `<li><a href="viec-lam">Kiếm thêm thu nhập</a></li>` : ""}${showHomes() ? `<li><a href="nha">Vun vén nhà</a></li>` : ""}</ul></div>
      </div>
      ${SHOW.legal ? `<nav class="flegal" aria-label="Thông tin về Vun Vén"><a href="gioi-thieu">Giới thiệu</a><a href="lien-he">Liên hệ</a><a href="dieu-khoan">Điều khoản sử dụng</a><a href="quyen-rieng-tu">Quyền riêng tư</a><a href="hoa-hong">Web kiếm tiền từ đâu?</a></nav>` : ""}
      <div class="disclose">
        <span>Một số liên kết là link tiếp thị liên kết (affiliate): Vun Vén có thể nhận hoa hồng khi bạn mua, bạn không trả thêm đồng nào. Giá mang tính tham khảo.</span>
        <span>© 2026 Vun Vén${SHOW.legal ? " · Công ty TNHH Scivia, mã số thuế 0319613586" : ""} · Ảnh sản phẩm: từ shop trên TikTok Shop · Ảnh trang chủ: Unsplash</span>
      </div>
    </div>
  </footer>`;

  /* thanh menu dưới trên điện thoại, có ở mọi trang */
  if (!document.querySelector(".bottom-nav, .duoi")) {
    const home = document.body.dataset.page === "home", saved = new URLSearchParams(location.search).get("saved") === "1";
    const on = c => c ? 'class="on" aria-current="page"' : "";
    const nav = document.createElement("nav");
    nav.className = "bottom-nav"; nav.setAttribute("aria-label", "Điều hướng");
    nav.innerHTML = `<a href="./" ${on(home)}><b>⌂</b>Trang chủ</a>
      <a href="blog" ${on(["blog", "guide"].includes(document.body.dataset.page))}><b>✎</b>Blog</a>
      <a href="https://hoantien.vunven.com"><b>₫</b>Hoàn tiền</a>
      <a href="tim-kiem?saved=1" ${on(saved)}><b>♡</b>Đã lưu</a>`;
    document.body.appendChild(nav);
  }

  const q = new URLSearchParams(location.search).get("q");
  if (q) document.getElementById("q").value = q;
  const nl = document.getElementById("nlForm");
  if (nl) nl.addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("Cảm ơn bạn! Thứ Sáu này tụi mình gửi báo giá đầu tiên nhé."); });
  syncSavedCount();
}

/* =========================================================
   TRANG CHỦ
   ========================================================= */
/* link YouTube/TikTok đầy đủ → khung nhúng; link khác trả về null */
function videoEmbed(url) {
  let m = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/.exec(url || "");
  if (m) return { src: `https://www.youtube-nocookie.com/embed/${m[1]}`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, tall: /\/shorts\//.test(url) };
  m = /tiktok\.com\/(?:@[\w.-]+\/video|player\/v1)\/(\d+)/.exec(url || "");
  return m ? { src: `https://www.tiktok.com/player/v1/${m[1]}`, thumb: "", tall: true } : null;
}
const emptyBox = text => `<p class="empty-box">${esc(text)}</p>`;
const outLink = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
const metaLine = list => list.filter(Boolean).map(esc).join(" · ");

/* có tin thật thì bỏ tin mẫu */
const realFirst = list => list.some(x => !x.mau) ? list.filter(x => !x.mau) : list;
const sampleTag = '<i class="sample">Tin mẫu</i>';

/* khung ảnh của tin: nhiều ảnh thì vuốt ngang; tin mẫu dùng hình vẽ, có nhãn */
const shots = (list, x, name) => {
  if (!list.length) return "";
  const many = list.length > 1, row = `<div class="shots"${many ? ` tabindex="0" role="group" aria-label="${list.length} ảnh"` : ""}>${list.map((p, i) => `<div class="shot"><img src="${esc(imgSrc(p))}" alt="${x.mau ? "Hình minh hoạ" : `Ảnh ${i + 1}`}: ${esc(name)}" loading="lazy">${x.mau ? '<span class="illus">Hình minh hoạ</span>' : ""}</div>`).join("")}</div>`;
  return many ? `<div class="gallery">${row}<button type="button" data-go="-1" aria-label="Ảnh trước" disabled>‹</button><button type="button" data-go="1" aria-label="Ảnh sau">›</button><span class="shot-no">1/${list.length}</span></div>` : row;
};
document.addEventListener("click", e => {
  const b = e.target.closest(".gallery [data-go]"); if (!b) return;
  const s = b.parentNode.querySelector(".shots");
  s.scrollTo({ left: (Math.round(s.scrollLeft / s.clientWidth) + +b.dataset.go) * s.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
document.addEventListener("scroll", e => {
  const g = e.target.closest?.(".gallery"); if (!g) return;
  const s = e.target, n = s.children.length, i = Math.round(s.scrollLeft / s.clientWidth);
  g.querySelector(".shot-no").textContent = `${i + 1}/${n}`;
  g.querySelector('[data-go="-1"]').disabled = i <= 0;
  g.querySelector('[data-go="1"]').disabled = i >= n - 1;
}, true);

const slug = s => String(s).toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/* mỗi tin một địa chỉ riêng, trùng tên thì thêm số */
const withIds = (list, name) => { const n = {}; return list.map(x => { const s = slug(x[name]); n[s] = (n[s] || 0) + 1; return { ...x, id: n[s] > 1 ? `${s}-${n[s]}` : s }; }); };
/* link có data-in: đổi nội dung ngay trong trang, nút quay lại của trình duyệt vẫn chạy */
function inPage(draw) {
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-in]"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); history.pushState(null, "", a.href); draw(); scrollTo({ top: 0, behavior: "instant" });
    document.querySelector("[data-focus]")?.focus({ preventScroll: true });
  });
  addEventListener("popstate", draw);
  draw();
}

/* ---------- việc làm ---------- */
const jobList = () => withIds(realFirst(JOBS), "title");
const jobRow = (j, on) => `<a class="jrow${on ? " on" : ""}" data-in href="viec-lam?viec=${j.id}"${on ? ' aria-current="true"' : ""}>${j.photo ? `<img src="${esc(imgSrc(j.photo))}" alt="" loading="lazy">` : ""}<span>${j.mau ? sampleTag : ""}<b>${esc(j.title)}</b>${j.pay ? `<strong>${esc(j.pay)}</strong>` : ""}<small>${metaLine([j.place, j.time])}</small></span></a>`;
function jobDetail(j) {
  const part = (t, l) => l?.length ? `<h3>${t}</h3><ul>${l.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : "";
  return `<a class="back" data-in href="viec-lam">‹ Danh sách việc</a>${shots([].concat(j.photo || []).slice(0, 1), j, j.title)}
    <div class="jbody">${j.mau ? sampleTag : ""}<h2 tabindex="-1" data-focus>${esc(j.title)}</h2><p class="hint">${metaLine([j.place, j.date])}</p>
    <div class="tags">${[j.pay, j.kind, j.time].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join("")}</div>
    ${j.mau ? '<p class="hint warn">Tin mẫu để bạn xem cách trình bày, không có việc này.</p>' : j.link ? `<a class="btn gold" href="${esc(j.link)}"${outLink(j.link)}>Ứng tuyển</a>` : ""}
    ${j.desc ? `<h3>Giới thiệu</h3><p>${esc(j.desc)}</p>` : ""}${part("Việc cần làm", j.viec)}${part("Yêu cầu", j.can)}${part("Bạn được gì", j.duoc)}</div>`;
}
/* chưa có tin thật thì đưa khách về trang chủ; muốn xem tin mẫu thì mở thêm ?mau=1 */
const onlySample = has => !has && new URLSearchParams(location.search).get("mau") !== "1" && (location.replace("./"), true);
function initJobs() {
  if (onlySample(showJobs())) return;
  renderChrome();
  const box = document.getElementById("jobs"), jobs = jobList();
  if (!jobs.length) { box.innerHTML = emptyBox("Chưa có tin tuyển dụng."); return; }
  inPage(() => {
    const q = new URLSearchParams(location.search).get("viec"), hit = jobs.find(j => j.id === q), cur = hit || jobs[0];
    box.className = `jobs${hit ? " open" : ""}`;
    box.innerHTML = `<div class="jlist">${jobs.map(j => jobRow(j, j === cur)).join("")}</div><article class="jdetail">${jobDetail(cur)}</article>`;
  });
}

/* ---------- nhà cho thuê, bán ---------- */
/* [khoá, nhãn, bắt buộc] */
const HOME_FIELDS = {
  thue: [["gia_dien", "Điện", 1], ["gia_nuoc", "Nước", 1], ["phi_khac", "Phí khác", 1], ["tien_coc", "Tiền cọc", 1], ["gac", "Gác"], ["ve_sinh_rieng", "Vệ sinh riêng"], ["gio_giac", "Giờ giấc"], ["cho_de_xe", "Chỗ để xe"], ["nau_an", "Nấu ăn"], ["thu_cung", "Thú cưng"], ["noi_that", "Nội thất"], ["ngay_vao_o", "Ngày vào ở"], ["thoat_nan", "Lối thoát nạn"]],
  ban: [["gia_moi_m2", "Giá mỗi m²", 1], ["giay_to", "Giấy tờ", 1], ["dang_the_chap", "Đang thế chấp", 1], ["kieu_dung_ten", "Đứng tên", 1], ["dien_tich_thuc_te_m2", "Diện tích thực tế (m²)"], ["ai_chiu_thue_phi", "Thuế, phí"], ["quy_hoach", "Quy hoạch"], ["duong_vao", "Đường vào"], ["so_phong_ngu", "Phòng ngủ"], ["so_tang", "Số tầng"]]
};
const expired = s => { const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s || ""); return !!m && new Date(+m[3], m[2] - 1, +m[1] + 1) <= new Date(); };
const askBox = x => `<details class="ck"><summary>${esc(x.title)}</summary><ul>${x.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>${x.note ? `<p>${esc(x.note)}</p>` : ""}</details>`;

const homePics = x => [].concat(x.anh || []).filter(Boolean);
const homePrice = x => (x.loai === "thue" ? x.gia_thang : x.gia_ban) || "Chưa ghi giá";
const homeArea = x => x.loai === "thue" ? x.dien_tich_m2 : x.dien_tich_theo_so_m2;
const homePlace = x => [x.phuong_xa, x.quan].filter(Boolean).join(", ");
/* "3.000.000₫/tháng", "3,5 triệu", "2,85 tỷ" → số đồng */
const priceNum = s => {
  const m = /([\d.,]+)\s*(tỷ|tỉ|triệu|tr)?/i.exec(s || ""); if (!m) return NaN;
  return m[2] ? parseFloat(m[1].replace(",", ".")) * (/^t[ỷỉ]/i.test(m[2]) ? 1e9 : 1e6) : +m[1].replace(/\D/g, "");
};
const homeList = () => withIds(realFirst(HOMES.filter(x => HOME_FIELDS[x.loai] && !expired(x.ngay_het_han))), "tieu_de");
const homeKind = x => x.loai === "thue" ? "Cho thuê" : "Bán";
const homeDone = x => x.xong ? `<em>${x.loai === "thue" ? "Đã cho thuê" : "Đã bán"}</em>` : "";

/* [tên quận, số tin], quận có tin đứng trước */
const districts = all => [...new Set([...all.map(x => x.quan).filter(Boolean), ...HOME_DISTRICTS])].map(n => [n, all.filter(x => x.quan === n).length]).sort((a, b) => !!b[1] - !!a[1]);

function homeCard(x) {
  const pics = homePics(x);
  return `<a class="hcard" data-in href="nha?tin=${x.id}"><span class="hpic">${pics[0] ? `<img src="${esc(imgSrc(pics[0]))}" alt="" loading="lazy">` : ""}<i class="hkind">${homeKind(x)}</i>${x.mau && pics[0] ? '<span class="illus">Hình minh hoạ</span>' : ""}${pics.length > 1 ? `<span class="shot-no">${pics.length} ảnh</span>` : ""}</span>
    <span class="hb">${x.mau ? sampleTag : ""}<b>${esc(x.tieu_de)}</b><strong>${metaLine([homePrice(x), homeArea(x) && `${homeArea(x)} m²`])}</strong><small>${esc(homePlace(x))}</small>${homeDone(x)}</span></a>`;
}
const homeGrid = list => `<div class="hgrid">${list.map(homeCard).join("")}</div>`;

function homeDetail(x) {
  const val = v => v === true ? "Có" : v === false ? "Không" : v;
  const facts = [...HOME_FIELDS[x.loai], ["vai_tro_nguoi_dang", "Người đăng", 1], ["ngay_dang", "Ngày đăng", 1], ["ngay_het_han", "Tin hết hạn", 1]]
    .filter(([k, , must]) => must || (x[k] !== undefined && x[k] !== ""));
  const phone = /^[\d\s.+()-]+$/.test(x.lien_he || ""), owner = /^chủ nhà$/i.test(x.vai_tro_nguoi_dang || "");
  return `<a class="back" data-in href="nha?quan=${slug(x.quan || "")}">‹ Nhà ở ${esc(x.quan || "")}</a>
    <div class="hdetail"><div>${shots(homePics(x), x, x.tieu_de)}${x.mo_ta ? `<p>${esc(x.mo_ta)}</p>` : ""}
      <dl>${facts.map(([k, l]) => `<div><dt>${l}</dt><dd>${esc(x[k] === undefined || x[k] === "" ? "Chưa ghi" : val(x[k]))}</dd></div>`).join("")}</dl></div>
    <aside><div class="hside">${x.mau ? sampleTag : ""}<h1 tabindex="-1" data-focus>${esc(x.tieu_de)}</h1><strong>${esc(homePrice(x))}</strong><p class="hint">${metaLine([homeKind(x), x.loai_nha, homeArea(x) && `${homeArea(x)} m²`])}<br>${esc(homePlace(x))}</p>${homeDone(x)}
      ${x.mau ? '<p class="hint">Tin mẫu để bạn xem cách trình bày, không có căn nhà này.</p>' : x.lien_he && !x.xong ? `<a class="btn gold block" href="${esc(phone ? "tel:" + x.lien_he.replace(/[^\d+]/g, "") : x.lien_he)}"${phone ? "" : outLink(x.lien_he)}>${phone ? "Gọi" : "Nhắn"} ${owner ? "chủ nhà" : "người đăng"}</a>` : ""}
      ${HOME_CONTACT && !x.mau ? `<p class="hint"><a href="${esc(HOME_CONTACT)}"${outLink(HOME_CONTACT)}>${esc(HOME_TEXT.report)}</a></p>` : ""}</div>
      <p class="hint warn">${esc(HOME_TEXT.deposit)}</p>${askBox(HOME_ASK[x.loai === "thue" ? 0 : 1])}</aside></div>`;
}

/* mốc giá: triệu nếu thuê, tỷ nếu bán */
const RANGES = { gia: [[0, 2], [2, 4], [4, 7], [7, Infinity]], dt: [[0, 20], [20, 40], [40, 70], [70, Infinity]] };
const rangeName = ([a, b], u) => !a ? `Dưới ${b} ${u}` : b === Infinity ? `Từ ${a} ${u}` : `${a} đến ${b} ${u}`;

function drawDistrict(box, name, all) {
  const here = all.filter(x => x.quan === name), others = all.filter(x => x.quan !== name), f = { loai: "", kind: "", gia: "", dt: "" };
  const kinds = [...new Set(here.map(x => x.loai_nha).filter(Boolean))];
  box.innerHTML = `<a class="back" data-in href="nha">‹ Chọn quận khác</a><h1 tabindex="-1" data-focus>Nhà ở ${esc(name)}</h1>
    ${here.length >= HOME_FILTER_MIN ? '<div class="hfilter"></div>' : ""}<div class="hout" aria-live="polite"></div>`;
  const bar = box.querySelector(".hfilter"), out = box.querySelector(".hout");
  const pick = (k, label, opts) => `<select data-f="${k}" aria-label="${label}"><option value="">${label}</option>${opts.map(([v, t]) => `<option value="${esc(v)}"${f[k] === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  const draw = () => {
    const unit = f.loai === "thue" ? 1e6 : 1e9, inR = (k, n) => { if (f[k] === "") return true; const [a, b] = RANGES[k][f[k]]; return n >= a && n < b; };
    if (bar) bar.innerHTML = `<div class="chips">${[["", "Tất cả"], ["thue", "Cho thuê"], ["ban", "Bán"]].map(([k, l]) => `<button type="button" data-loai="${k}" aria-pressed="${k === f.loai}">${l}</button>`).join("")}</div>
      ${pick("kind", "Loại nhà", kinds.map(k => [k, k]))}${f.loai ? pick("gia", "Giá", RANGES.gia.map((r, i) => [i, rangeName(r, f.loai === "thue" ? "triệu" : "tỷ")])) : ""}${pick("dt", "Diện tích", RANGES.dt.map((r, i) => [i, rangeName(r, "m²")]))}`;
    const rows = here.filter(x => (!f.loai || x.loai === f.loai) && (!f.kind || x.loai_nha === f.kind) && inR("gia", priceNum(homePrice(x)) / unit) && inR("dt", parseFloat(String(homeArea(x)).replace(",", "."))));
    out.innerHTML = rows.length ? `<p class="hint">${rows.length} tin</p>${homeGrid(rows)}`
      : here.length ? `${emptyBox("Không có tin nào hợp bộ lọc.")}<button type="button" class="btn" data-clear>Xoá bộ lọc</button>`
      : `${emptyBox(`${name} chưa có tin nào.`)}${others.length ? `<h2 class="sub">Tin ở nơi khác</h2>${homeGrid(others.slice(0, 4))}` : ""}`;
  };
  box.onclick = e => {
    const b = e.target.closest("[data-loai],[data-clear]"); if (!b) return;
    if (b.dataset.clear !== undefined) f.loai = f.kind = f.dt = ""; else f.loai = b.dataset.loai;
    f.gia = ""; draw(); (bar.querySelector(`[data-loai="${f.loai}"]`)).focus();
  };
  box.onchange = e => { const k = e.target.dataset.f; if (k) { f[k] = e.target.value; draw(); bar.querySelector(`[data-f=${k}]`).focus(); } };
  draw();
}

function initHomes() {
  if (onlySample(showHomes())) return;
  renderChrome();
  const box = document.getElementById("homes"), check = document.getElementById("checkSec");
  drawChecklist();
  inPage(() => {
    const all = homeList(), q = new URLSearchParams(location.search), tin = all.find(x => x.id === q.get("tin"));
    const names = districts(all), name = names.find(([n]) => slug(n) === q.get("quan"))?.[0];
    box.onclick = box.onchange = null; check.hidden = !!(tin || name);
    if (tin) box.innerHTML = homeDetail(tin);
    else if (name) drawDistrict(box, name, all);
    else box.innerHTML = `<h1>${secIcon("nha")}Vun vén nhà</h1><p class="hint">Nhà cho thuê, nhà bán, đồ cần sắm</p><h2 class="hq">Bạn tìm nhà ở quận nào?</h2><p class="hint">${esc(HOME_CITY)}. Quận có tin nằm đầu tiên.</p>
      <div class="dist">${names.map(([n, c]) => `<a data-in href="nha?quan=${slug(n)}"${c ? ' class="has"' : ""}>${esc(n)}${c ? `<b>${c} tin</b>` : ""}</a>`).join("")}</div>
      ${HOME_CONTACT ? `<a class="btn" href="${esc(HOME_CONTACT)}"${outLink(HOME_CONTACT)}>Gửi tin nhà</a>` : ""}`;
  });
}

/* ---------- biểu tượng của từng mục ---------- */
const TILE_ICONS = {
  viec: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',
  nha: '<path d="M3 11 12 4l9 7M6 9.5V20h12V9.5M10 20v-6h4v6"/>',
  khoe: '<path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 20 9.2C20 15 12 20 12 20Z"/><path d="M12 10v5M9.5 12.5h5"/>',
  the: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
  blog: '<path d="M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>'
};
const secIcon = k => `<i class="ti t-${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${TILE_ICONS[k]}</svg></i>`;
document.querySelectorAll("[data-i]").forEach(el => { el.outerHTML = secIcon(el.dataset.i); });
function drawChecklist() {
  const box = document.getElementById("homeCheck"), KEY = "vv-nha";
  if (!HOME_CHECKLIST.length) { box.innerHTML = emptyBox("Danh sách đang soạn."); return; }
  let done; try { done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { done = new Set(); }
  const key = (g, i) => `${g.group}|${i.name}`, keys = g => g.items.map(i => key(g, i)), all = HOME_CHECKLIST.flatMap(keys);
  const has = list => `${list.filter(k => done.has(k)).length}/${list.length}`;
  box.innerHTML = `<p class="hint">${esc(HOME_TEXT.checkIntro)}</p><div class="ck-top"><b id="ckCount"></b><button type="button" id="ckClear">Bỏ hết dấu</button></div>`
    + `<div class="ck-grid">` + HOME_CHECKLIST.map(g => `<details class="ck"><summary>${esc(g.group)} <small data-count></small></summary><p>${esc(g.note)}</p>${g.items.map(i =>
      `<div class="ck-row"><label><input type="checkbox" value="${esc(key(g, i))}"><span><b>${esc(i.name)}</b><small>${esc(i.note)}</small></span></label>${i.link ? `<a href="${esc(i.link)}" ${EXT}>Xem món</a>` : ""}</div>`).join("")}</details>`).join("")
    + askBox(HOME_SKIP) + "</div>"
    + (HOME_CHECKLIST.some(g => g.items.some(i => i.link)) ? `<p class="hint">${esc(HOME_TEXT.affiliate)}</p>` : "");
  const sync = () => {
    box.querySelectorAll("input").forEach(i => { i.checked = done.has(i.value); });
    box.querySelectorAll("[data-count]").forEach((el, n) => { el.textContent = has(keys(HOME_CHECKLIST[n])); });
    document.getElementById("ckCount").textContent = `Đã có ${has(all)} món`;
    document.getElementById("ckClear").hidden = !all.some(k => done.has(k));
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {} sync(); };
  box.onchange = e => { e.target.checked ? done.add(e.target.value) : done.delete(e.target.value); save(); };
  document.getElementById("ckClear").onclick = () => { done.clear(); save(); };
  sync();
}

/* bấm mới tải video để trang nhẹ (trang chủ và bài blog) */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-video]"); if (!b) return;
  const d = document.createElement("div");
  d.className = "ph" + (b.dataset.tall === "true" ? " tall" : "");
  d.innerHTML = `<iframe src="${esc(b.dataset.video)}" title="${esc(b.getAttribute("aria-label"))}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  b.replaceWith(d);
});

/* trang chủ: bài ghim rồi tới bài mới nhất, tất cả 6 bài */
function drawBlog() {
  const top = BLOG.filter(b => b.pinned).slice(0, 3), list = [...top, ...BLOG.filter(b => !top.includes(b))].filter(b => b.url && b.cover).slice(0, 6);
  document.getElementById("doc").innerHTML = list.map(b => `<a href="${esc(b.url)}"${outLink(b.url)}><img src="${esc(imgSrc(b.cover))}" alt="" width="1200" height="750" loading="lazy"><h3>${esc(b.title)}</h3></a>`).join("");
}

function initHome() {
  renderChrome();
  drawBlog();
  /* khối việc, khối nhà nằm trong <template>, có tin thật thì mới đưa ra trang */
  document.querySelectorAll("template[data-khi]").forEach(t => { if (t.dataset.khi === "jobs" ? showJobs() : showHomes()) t.replaceWith(t.content); });
  /* mang link vừa dán sang trang hoàn tiền; để sau dấu # nên không gửi lên máy chủ */
  document.getElementById("nhanh").addEventListener("submit", e => { e.preventDefault(); const v = document.getElementById("lk0").value.trim(); location.href = CASHBACK + (v ? "/#link=" + encodeURIComponent(v) : ""); });
  /* nút hút nhẹ theo chuột, chỉ khi dùng chuột và không bật giảm chuyển động */
  const vung = document.getElementById("nhanh"), nutHut = vung.querySelector(".nut");
  if (matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) {
    vung.addEventListener("pointermove", e => { const r = nutHut.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, gan = Math.hypot(x, y) < 130; nutHut.style.translate = gan ? `${Math.max(-10, Math.min(10, x * .18))}px ${Math.max(-6, Math.min(6, y * .25))}px` : "0 0"; });
    vung.addEventListener("pointerleave", () => { nutHut.style.translate = "0 0"; });
  }
  /* cuộn tới mục nào thì sáng mục đó ở menu */
  const links = document.querySelectorAll(".dau nav a, .duoi a"), ids = ["nguon-thu", "tiet-kiem", "blog"].filter(id => document.getElementById(id));
  let wait = 0;
  const mark = () => {
    wait = 0; let on = "";
    for (const id of ids) if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .45) on = id;
    const want = on === "blog" ? "blog" : on ? `./#${on}` : "./";
    links.forEach(l => l.getAttribute("href") === want ? l.setAttribute("aria-current", on ? "true" : "page") : l.removeAttribute("aria-current"));
  };
  addEventListener("scroll", () => { if (!wait) wait = requestAnimationFrame(mark); }, { passive: true });
  mark();
}

/* =========================================================
   TRANG TÌM KIẾM VÀ ĐỒ ĐÃ LƯU
   ========================================================= */
/* mô tả và địa chỉ chính riêng cho từng trang */
function setMeta(desc, path) {
  const put = (sel, tag, attrs) => { let el = document.head.querySelector(sel); if (!el) { el = document.createElement(tag); document.head.appendChild(el); } for (const k in attrs) el.setAttribute(k, attrs[k]); };
  put('meta[name="description"]', "meta", { name: "description", content: desc });
  put('link[rel="canonical"]', "link", { rel: "canonical", href: `https://vunven.com/${path}` });
  put('meta[property="og:url"]', "meta", { property: "og:url", content: `https://vunven.com/${path}` });
  put('meta[property="og:title"]', "meta", { property: "og:title", content: document.title });
  put('meta[property="og:description"]', "meta", { property: "og:description", content: desc });
}

function initSearch() {
  const params = new URLSearchParams(location.search), q = (params.get("q") || "").trim(), saved = params.get("saved") === "1";
  renderChrome();
  const norm = s => flat(s), ids = Saved.get();
  const list = saved ? ALL.filter(p => ids.includes(p.id)) : q ? ALL.filter(p => norm(`${p.name} ${personaById(p.persona).name}`).includes(norm(q))) : [];
  const title = saved ? "Đồ bạn đã lưu" : q ? `Kết quả cho “${q}”` : "Bạn muốn tìm gì?";
  document.title = `${title} | Vun Vén`;
  document.getElementById("crumbName").textContent = saved ? "Đồ đã lưu" : "Tìm kiếm";
  const head = document.getElementById("listHead");
  head.innerHTML = `<h1>${esc(title)}</h1><p>${saved ? "Bấm trái tim ở món nào thì món đó nằm ở đây. Danh sách chỉ lưu trên trình duyệt này." : q ? "Tìm trong món đồ và bài viết." : "Gõ tên món đồ hoặc điều bạn đang thắc mắc vào ô tìm ở trên."}</p>`;
  document.getElementById("listGrid").innerHTML = list.length ? list.map(productCard).join("")
    : saved || q ? `<div class="empty">${saved ? "Bạn chưa lưu món nào." : "Chưa tìm thấy gì. Bạn thử gõ ngắn hơn, hoặc xem danh sách bài viết."}<br><br><a class="btn" href="blog">Xem các bài viết</a></div>` : "";
  if (q && !saved) searchPosts(q);
}

/* tìm cả bài blog: đọc danh sách bài trong blog.html, hiện dưới phần sản phẩm */
async function searchPosts(q) {
  const list = document.getElementById("listGrid"), clean = s => s.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  /* khách gõ có dấu thì so có dấu ("thẻ" khác "thế"), gõ không dấu thì bỏ dấu cả hai bên */
  const key = clean(q) === flat(clean(q)) ? s => flat(clean(s)) : clean;
  const text = key(q), words = text.split(" "); if (!text) return;
  let all;
  try {
    const r = await fetch("blog"); if (!r.ok) return;
    const doc = new DOMParser().parseFromString(await r.text(), "text/html");
    all = [...doc.querySelectorAll(".posts .post")].map(el => ({ el, h: ` ${key(el.querySelector("h2")?.textContent || "")} `, all: ` ${key(el.querySelector("p")?.textContent || "")} ` }));
  } catch { return; }
  /* đúng cụm từ trong tên bài, rồi trong phần giới thiệu; không có thì tìm bài có đủ các chữ trong tên */
  const inTitle = all.filter(x => x.h.includes(` ${text} `)), inText = all.filter(x => !inTitle.includes(x) && x.all.includes(` ${text} `));
  let hit = [...inTitle, ...inText];
  if (!hit.length) hit = all.filter(x => words.every(w => x.h.includes(` ${w} `)));
  const card = /tin dung/.test(flat(q));
  if (!hit.length && !card) return;
  const empty = list.querySelector(".empty"); if (empty) { empty.classList.add("has-posts"); empty.textContent = "Chưa có sản phẩm này, bạn xem phần bên dưới nhé."; }
  const box = document.createElement("section"); box.className = "found-posts";
  box.innerHTML = `${card ? `<a class="btn" href="the-tin-dung">Thẻ tín dụng nào hợp với bạn</a>` : ""}${hit.length ? `<h2>${hit.length} bài viết</h2>` : ""}<div class="posts"></div>`;
  box.lastElementChild.append(...hit.map(x => document.adoptNode(x.el)));
  list.after(box);
  foldPosts(box.lastElementChild);
}
/* danh sách bài dài: hiện 12 bài, bấm để xem thêm; quay lại trang thì vẫn mở tới chỗ cũ */
function foldPosts(posts, key) {
  const STEP = 12, items = [...posts.children]; if (items.length <= STEP) return;
  let n = STEP; try { n = Math.max(STEP, +(key && sessionStorage.getItem(key)) || 0); } catch {}
  const more = document.createElement("button"); more.type = "button"; more.className = "btn cmore"; more.textContent = "Xem thêm bài";
  const show = () => { items.forEach((x, i) => { x.hidden = i >= n; }); more.hidden = n >= items.length; };
  more.onclick = () => { const from = n; n += STEP; try { if (key) sessionStorage.setItem(key, n); } catch {} show(); items[from]?.querySelector("a.b")?.focus({ preventScroll: true }); };
  posts.after(more); show();
}

/* =========================================================
   TRANG REVIEW (dạng trang chi tiết sản phẩm)
   ========================================================= */
function initReview() {
  const r = reviewById(new URLSearchParams(location.search).get("id")) || REVIEWS[0];
  if (!SHOW.reviews || !productById(r.product)) { location.replace(productById(r.product) ? `san-pham?id=${r.product}` : "./"); return; }
  const p = productById(r.product), per = personaById(p.persona);
  renderChrome();
  document.title = `${r.title} | Vun Vén`;
  setMeta(r.summary.slice(0, 155), `review?id=${r.id}`);
  const shops = shopsOf(p), d = off(p);
  const related = ALL.filter(x => x.persona === per.id && x.id !== p.id);

  document.getElementById("app").innerHTML = `
  <div class="wrap">
    <div class="crumbs"><a href="./">Trang chủ</a> › Review</div>
    <div class="pdp">
      <div class="gallery">
        <div class="main">${photoHTML(p)}</div>
        <button class="heart ${Saved.has(p.id) ? "on" : ""}" data-save="${p.id}" aria-label="Lưu">${ICON.heart}</button>
      </div>
      <div class="buybox">
        ${p.outOfStock ? `<span class="tag">Tạm hết hàng</span>` : p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}
        <h1>${esc(p.name)}</h1>
        <div class="by">${rateLine(p)} · <span>Vun Vén chấm <b>${r.score}/10</b></span></div>
        <div class="pricebox">
          <div class="note" style="margin:0 0 2px">${multi(p) ? "Giá tốt nhất" : "Giá"} · ${SHOPS[p.bestShop].name}</div>
          <div class="bprice"><b>${priceHTML(p)}</b>${p.oldPrice ? `<em>-${d}%</em><s>${fmt(p.oldPrice)}</s>` : ""}</div>
        </div>
        ${compareTable(p)}
        <div class="buybtns">
          <button class="save-btn ${Saved.has(p.id) ? "on" : ""}" data-save="${p.id}">${ICON.heart} Lưu lại xem sau</button>
        </div>
        <ul class="hl">
          <li>${ICON.check}<span><b>Hợp với:</b> ${esc(r.fitFor.join(", ").toLowerCase())}</span></li>
          <li>${ICON.tag}<span>Rẻ nhất hiện tại ở <b>${SHOPS[p.bestShop].name}</b>${p.freeship ? " · Freeship" : ""}</span></li>
          <li>${ICON.book}<span>Bài review ${r.readTime} phút đọc · cập nhật ${r.date}</span></li>
        </ul>
        <details open><summary>Mẹo mua rẻ hơn</summary><div class="dc"><ul class="tips-ul">${r.saveTips.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></details>
        <details><summary>Tóm tắt nhanh</summary><div class="dc">${esc(r.summary)}</div></details>
        <details><summary>Thông số chính</summary><div class="dc"><table>${r.specs.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table></div></details>
        <details><summary>Ai không nên mua?</summary><div class="dc"><ul style="margin:0;padding-left:18px">${r.notFor.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></details>
      </div>
    </div>

    <div class="article-wrap">
      <article class="article">
        <span class="kicker">Review chi tiết</span>
        <h2 class="t">${esc(r.title)}</h2>
        <div class="byline"><span>Bởi <b style="color:var(--ink)">${esc(r.author)}</b></span><span>${r.date}</span><span>${r.readTime} phút đọc</span></div>
        <div class="sample-note">Đây là <b>bài viết minh hoạ</b>, chưa phải trải nghiệm dùng thật. Điểm số và nhận xét chỉ để tham khảo.</div>
        <div class="tldr"><h3>Tóm lại</h3><p>${esc(r.summary)}</p></div>
        <div class="pc">
          <div class="pros"><h4>Điểm cộng</h4><ul>${r.pros.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div class="cons"><h4>Điểm trừ</h4><ul>${r.cons.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        </div>
        ${r.sections.map(s => `<h3 class="s">${esc(s.h)}</h3><p class="body">${esc(s.p)}</p>`).join("")}
        <div class="savebox"><h4>Mẹo mua rẻ hơn</h4><ol>${r.saveTips.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>
        <div class="fit">
          <div><h4>Nên mua nếu bạn là…</h4><ul>${r.fitFor.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div><h4>Cân nhắc lại nếu…</h4><ul>${r.notFor.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        </div>
      </article>
      <aside>
        <div class="scorecard">
          <div class="big"><b>${r.score}</b><span><strong>Điểm Vun Vén</strong>trên thang 10</span></div>
          <div class="bars">${Object.entries(r.scores).map(([k, v]) => `<div class="bar"><span>${esc(k)}</span><i style="--v:${v}"></i><b>${v}</b></div>`).join("")}</div>
          <div class="verdict"><h4>Kết luận</h4>${esc(r.verdict)}</div>
          <div style="margin-top:16px"><a class="btn block gold" href="${esc(p.link[p.bestShop])}" ${EXT}>Mua ở sàn rẻ nhất · ${fmt(p.price)}</a></div>
        </div>
      </aside>
    </div>

    <section class="sec">
      <div class="sec-title"><h2>Cùng bộ “${esc(per.name)}”</h2></div>
      <div class="grid g4">${related.slice(0, 4).map(productCard).join("")}</div>
    </section>
    <section class="sec" style="padding-top:0">
      <div class="sec-title"><h2>Review khác</h2></div>
      <div class="posts">${REVIEWS.filter(x => x.id !== r.id).map(x => { const xp = productById(x.product), xper = personaById(xp.persona); return `<a class="post" href="review?id=${x.id}"><div class="ph"><img src="${imgSrc(xp.img)}" alt="" loading="lazy"></div><div class="b"><span class="kicker">Review · ${esc(xper.name)}</span><h3>${esc(x.title)}</h3><div class="m"><span class="score-chip">${x.score}/10</span><span>${x.readTime} phút đọc</span></div></div></a>`; }).join("")}</div>
    </section>
  </div>
  <div class="sticky-buy"><b>${priceHTML(p)}</b><a class="btn dark" href="${esc(p.link[p.bestShop])}" ${EXT}>${p.outOfStock ? "Xem ở" : multi(p) ? "Rẻ nhất ở" : "Mua ở"} ${SHOPS[p.bestShop].name}</a></div>`;
}

/* =========================================================
   TRANG SẢN PHẨM + SO GIÁ (mọi sản phẩm)
   ========================================================= */
function initProduct() {
  const id = new URLSearchParams(location.search).get("id");
  const p = productById(id) || (id ? null : ALL[0]);
  if (!p) { location.replace("tim-kiem"); return; }
  const per = personaById(p.persona), r = SHOW.reviews && p.review && reviewById(p.review), d = off(p);
  renderChrome();
  document.title = `${multi(p) ? "So giá " : ""}${p.name} | Vun Vén`;
  setMeta(p.why || p.name, `san-pham?id=${p.id}`);
  const related = ALL.filter(x => x.persona === per.id && x.id !== p.id);
  document.getElementById("app").innerHTML = `
  <div class="wrap">
    <div class="crumbs"><a href="./">Trang chủ</a> › ${multi(p) ? "So giá" : "Sản phẩm"}</div>
    <div class="pdp">
      <div class="gallery">
        <div class="main">${photoHTML(p)}</div>
        <button class="heart ${Saved.has(p.id) ? "on" : ""}" data-save="${p.id}" aria-label="Lưu">${ICON.heart}</button>
      </div>
      <div class="buybox">
        ${p.outOfStock ? `<span class="tag">Tạm hết hàng</span>` : p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}
        <h1>${esc(p.name)}</h1>
        <div class="by">${rateLine(p)}</div>
        <div class="pricebox">
          <div class="note" style="margin:0 0 2px">${multi(p) ? "Giá tốt nhất" : "Giá"} · ${SHOPS[p.bestShop].name}</div>
          <div class="bprice"><b>${priceHTML(p)}</b>${p.oldPrice ? `<em>-${d}%</em><s>${fmt(p.oldPrice)}</s>` : ""}</div>
        </div>
        ${compareTable(p)}
        <div class="buybtns">
          ${p.noCashback ? `<div class="cb-box"><p>Món này hiện chưa có hoàn tiền.</p></div>` : `<div class="cb-box"><a class="btn block" id="cbGo" href="${CASHBACK}">Nhận hoàn tiền món này</a>
            <p id="cbNote">Mua thẳng từ trang này có thể không được hoàn. Muốn hoàn thì tạo link ở trang hoàn tiền trước.</p></div>`}
          ${r ? `<a class="btn block" href="review?id=${r.id}">${ICON.book} Đọc review trước khi mua · ${r.score}/10</a>` : ""}
          <button class="save-btn ${Saved.has(p.id) ? "on" : ""}" data-save="${p.id}">${ICON.heart} Lưu lại, đợi giá tốt hơn</button>
        </div>
        <ul class="hl">
          <li>${ICON.check}<span><b>Vì sao đáng mua:</b> ${esc(p.why)}</span></li>
        </ul>
        <details open><summary>Trước khi mua, tự hỏi…</summary><div class="dc"><ul class="tips-ul">
          <li>Mình đã có món nào làm được việc tương tự chưa?</li>
          <li>Nếu đợi tới ngày đôi (11.11, 12.12) có rẻ hơn không?</li>
          <li>Có thể mượn, thuê hoặc mua lại đồ cũ không?</li>
        </ul></div></details>
        <details><summary>Đừng phí tiền vào… (bộ ${esc(per.name)})</summary><div class="dc"><ul class="tips-ul">${per.skip.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></details>
      </div>
    </div>
    <section class="sec">
      <div class="sec-title"><h2>Cùng bộ “${esc(per.name)}”</h2></div>
      <div class="grid g4">${related.slice(0, 4).map(productCard).join("")}</div>
    </section>
  </div>
  <div class="sticky-buy"><b>${priceHTML(p)}</b><a class="btn dark" href="${esc(p.link[p.bestShop])}" ${EXT}>${p.outOfStock ? "Xem ở" : multi(p) ? "Rẻ nhất ở" : "Mua ở"} ${SHOPS[p.bestShop].name}</a></div>`;

  /* Nút hoàn tiền: copy sẵn link gốc của món rồi mở trang hoàn tiền để khách dán */
  if (!p.noCashback) fetch("data/nguon-gia.json").then(x => x.json()).then(src => {
    const link = (src[p.id] || {})[p.bestShop];
    if (!link) return;
    const go = document.getElementById("cbGo");
    go.textContent = "Copy link, qua nhận hoàn tiền";
    document.getElementById("cbNote").textContent = "Qua trang hoàn tiền, dán link vừa copy rồi mua. Mua thẳng từ trang này có thể không được hoàn.";
    go.addEventListener("click", async e => {
      e.preventDefault();
      try { await navigator.clipboard.writeText(link); location.href = CASHBACK; }
      catch { prompt("Copy link này rồi dán ở trang hoàn tiền:", link); location.href = CASHBACK; }
    });
  }).catch(() => {});
}

/* ---------- blog (trang do scripts/tao-blog.mjs tạo) ---------- */
function initBlog() {
  renderChrome();
  const posts = document.querySelector("main .posts"); if (posts) foldPosts(posts, "vv-blog-n");
}

/* ---------- thẻ tín dụng: lọc, mở chi tiết, so sánh 2 tới 3 thẻ, tra mã MCC ---------- */
const flat = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const cardInfo = c => {
  const has = v => v !== undefined && v !== null && v !== "", no = "Chưa rõ", kind = c.hoantien || (c.hoan ? "Có hoàn tiền" : "Chưa tìm thấy");
  const vnd = n => `${n.toLocaleString("vi-VN")}₫`, amt = n => kind === "Hoàn bằng điểm" ? `${n.toLocaleString("vi-VN")} điểm` : vnd(n);
  const free = (v, y) => v && (/^(miễn|hoàn|giảm)/i.test(v) ? v : `${y}: ${v[0].toLowerCase()}${v.slice(1)}`);
  /* chi nhiều mới tới mức cao nhất; "mỗi 1 triệu", "giao dịch từ 1 triệu", mức tính theo năm thì không phải bậc chi */
  const tier = c.min === 0 && /triệu/.test(`${c.hoan} ${c.trangc}`.replace(/mỗi [\d.]+ triệu|giao dịch từ [\d.]+ triệu|[\d.]+ triệu( điểm)?\/năm/gi, ""));
  const [d, m, y] = (c.han || "").slice(0, 10).split("/").map(Number);
  /* thể lệ đã hết hạn thì không hiện mức hoàn như ưu đãi đang chạy */
  const old = [c.kiemgc, c.luuy].map(s => /thể lệ[^.]*đã hết hạn[^.,]*/i.exec(s || "")?.[0]).find(Boolean) || "", expired = !!old || /hết hạn/.test(c.han || "") || !!(y && new Date(y, m - 1, d + 1) < new Date());
  const pays = !expired && !["Không có", "Chưa tìm thấy"].includes(kind);
  /* không có mức chi tối thiểu thì lấy câu nói về mức chi trong hoan, trangc */
  const spend = [c.hoan, c.trangc].filter(Boolean).join(". ").split(/(?<=[.;])\s+/).filter(s => /(chi|ăn uống) (từ|dưới|trên|ít hơn|\d)/i.test(s) && /triệu/.test(s) && /tháng|kỳ/.test(s)).join(" ");
  return {
    kind, pays, old: expired ? old || "Thể lệ đã hết hạn" : "", hoan: expired && /\d/.test(c.hoan || "") ? `Mức cũ: ${c.hoan}` : c.hoan, pct: has(c.hmax) && !expired ? `${String(c.hmax).replace(".", ",")}%` : "",
    label: { "Có hoàn tiền": "Hoàn tới", "Hoàn bằng điểm": "Tích điểm tới", "Tích dặm bay": "Tích dặm tới", "Ưu đãi ngắn hạn": "Ưu đãi ngắn hạn, tới" }[kind],
    word: expired ? "Thể lệ đã hết hạn" : { "Có hoàn tiền": "Có hoàn tiền", "Không có": "Không hoàn tiền", "Chưa tìm thấy": "Chưa tìm thấy mức hoàn" }[kind] || kind,
    unsure: !!c.nguonhoan, expired,
    cap: has(c.tran) ? [`Tới ${amt(c.tran)}${kind === "Ưu đãi ngắn hạn" ? "" : "/tháng"}`, c.trangc] : [c.trangc || no, ""],
    tier,
    min: c.min === 0 ? tier ? "Không bắt buộc, nhưng mức cao nhất cần chi nhiều hơn" : "Không yêu cầu" : has(c.min) ? `Từ ${vnd(c.min)}/tháng` : spend || no,
    fee: c.ptn === 0 ? "Miễn phí" : has(c.ptn) ? vnd(c.ptn) : c.ptngc || no,
    feeNote: has(c.ptn) ? c.ptngc : "", free: c.ptn === 0 ? "" : [free(c.mien1, "Miễn năm đầu"), free(c.mien2, "Miễn năm sau")].filter(Boolean).join(". "),
    rate: c.lai || no, cond: [has(c.tn) ? `Thu nhập từ ${vnd(c.tn)}/tháng` : "", c.tngc].filter(Boolean).join(". "),
    point: kind !== "Hoàn bằng điểm" ? "" : has(c.giadiem) ? `1 điểm bằng ${vnd(c.giadiem)}` : "Chưa rõ 1 điểm đổi được bao nhiêu",
    open: !c.tt || c.tt === "Đang mở" || c.mau,
    ok: c.kiem === "Khớp nguồn ngân hàng", clash: c.kiem === "Nguồn ngân hàng lệch nhau",
    check: c.kiem === "Khớp nguồn ngân hàng" ? `Đã đối chiếu ${(c.kiemngay || "").split("-").reverse().join("/")}`.trim() : c.kiem === "Nguồn ngân hàng lệch nhau" ? "Nguồn lệch nhau" : "Chưa xác nhận đủ"
  };
};
/* thẻ đã đối chiếu với ngân hàng lên trước, trong mỗi nhóm thì hoàn tiền trước, điểm sau; thẻ hết hạn, chưa thấy mức hoàn, không hoàn xuống cuối */
const cardRank = c => { const i = cardInfo(c); const n = i.ok ? 0 : i.clash ? 1 : 2; return !i.pays ? (i.kind === "Không có" ? 16 : 13) + n : i.unsure || i.expired ? 9 + n : n * 3 + ({ "Có hoàn tiền": 0, "Hoàn bằng điểm": 1 }[i.kind] ?? 2); };
function cardBox(c, on, need) {
  const i = cardInfo(c), text = need === "online" && c.online ? `Mua online: ${c.online}` : c.hoan === "Chưa tìm thấy" ? "" : i.hoan;
  const row = (k, v, sub) => { const long = v.length > 34; return `<div><dt>${k}</dt><dd${v === "Chưa rõ" ? ' class="no"' : ""}>${long ? `<small>${esc(v)}</small>` : esc(v)}${sub ? `<small>${esc(sub)}</small>` : ""}</dd></div>`; };
  const more = [["Hoàn tiền", i.hoan], ["Đổi điểm", i.point], ["Mua online", c.online], ["Thể lệ tới", c.han], ["Mức hoàn lấy từ", c.nguonhoan], ["Mạng thẻ", c.mang], ["Tuổi", c.tuoi], ["Miễn lãi", c.ml], ["Lãi, ghi thêm", c.laigc], ["Phí ngoại tệ", c.nt], ["Rút tiền mặt", c.rut], ["Trả chậm", c.cham], ["Lưu ý", c.luuy]].filter(([, v]) => v);
  const note = [c.tt === "Cần hỏi lại" ? "Chưa chắc thẻ còn mở, hỏi ngân hàng trước." : "", i.expired && !(c.kiemgc || "").includes(i.old) ? `${i.old}.` : "", c.kiemgc ? `${i.clash ? "Ngân hàng ghi không khớp nhau: " : ""}${c.kiemgc}.` : ""].filter(Boolean).join(" ");
  return `<article class="cc">
    <div class="cc-face${i.pays ? "" : " off"}"><span class="cc-bank">${esc(c.nh)}<i class="cc-kiem${i.ok ? " ok" : ""}">${i.check}</i></span><h2>${esc(c.ten)}</h2>
      <p class="cc-pct">${i.pct && i.pays ? `<small>${need && need !== "mien-phi" ? "Mức cao nhất, tính mọi nhóm chi" : i.label}</small><b>${i.pct}</b>` : `<strong>${i.word}</strong>`}</p></div>
    ${text || note ? `<div class="cc-mid">${note ? `<p class="cc-note">${esc(note)}</p>` : ""}${text ? `<p class="cc-for">${esc(text)}</p>` : ""}</div>` : ""}
    <dl>${i.pays ? row("Hoàn tối đa", ...i.cap) + row("Phải chi", i.min) : ""}${row("Phí năm", i.fee, [i.feeNote, i.free].filter(Boolean).join(". "))}${row("Lãi", i.rate)}${i.cond ? row("Điều kiện", i.cond) : ""}</dl>
    ${i.open && (i.ok || i.clash) ? "" : `<p class="cc-ask">${i.ok || i.clash ? "" : "Chưa xác nhận đủ, hỏi ngân hàng trước khi mở. "}${i.open ? "" : "Hỏi ngân hàng xem còn mở không."}</p>`}
    <button type="button" class="cc-cmp" data-cmp="${c.id}" aria-pressed="${on}" aria-label="So sánh ${esc(c.ten)}">So sánh</button>
    <details><summary>Chi tiết</summary>${more.map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join("")}<p>${[["Trang thẻ", c.ng], ["Thể lệ hoàn tiền", c.ngh], ["Biểu phí", c.ngp]].filter(([, u], n, a) => u && a.findIndex(x => x[1] === u) === n).map(([k, u]) => `<a href="${esc(u)}"${outLink(u)}>${k}</a>`).join(" · ")}${c.ngay ? `<br>Xem ngày ${esc(c.ngay.split("-").reverse().join("/"))}` : ""}</p></details>
  </article>`;
}
function initCards() {
  renderChrome();
  const box = document.getElementById("cards"), q = new URLSearchParams(location.search), STEP = 9, MAX = 3;
  const all = withIds(realFirst(CARDS).filter(c => c.tt !== "Ngừng phát hành"), "ten");
  const banks = [...new Set(all.map(c => c.nh))].sort((a, b) => a.localeCompare(b, "vi")), needs = CARD_NEEDS.filter(([k]) => all.some(c => c.nhu?.includes(k)));
  const st = { nhu: needs.some(([k]) => k === q.get("nhu")) ? q.get("nhu") : "", nh: banks.includes(q.get("nh")) ? q.get("nh") : "", xep: q.get("xep") === "phi" ? "phi" : "" };
  let shown = STEP, picked = [], name = "", only = null, mccOn = false, mcc = q.get("xem") === "mcc" || toi === "ma-mcc";
  if (["tim-the", "ma-mcc"].includes(toi)) toi = "";
  box.innerHTML = `<nav class="ctabs" aria-label="Trong trang này"><a href="the-tin-dung" class="on">Tìm thẻ</a><a href="the-tin-dung?xem=mcc" data-mcc>Tra mã MCC</a></nav>
    <section id="tim-the"><h2 class="hq" id="needH"${needs.length ? "" : " hidden"}>Bạn hay chi vào đâu?</h2><div class="chips"${needs.length ? "" : " hidden"} role="group" aria-labelledby="needH"><button type="button" data-nhu="">Tất cả</button>${needs.map(([k, n]) => `<button type="button" data-nhu="${k}">${esc(n)}</button>`).join("")}</div>
    <div class="cbar"><label>Ngân hàng<select name="nh"><option value="">Tất cả</option>${banks.map(b => `<option>${esc(b)}</option>`).join("")}</select></label>
      <label>Xếp theo<select name="xep"><option value="">Hoàn tiền trước</option><option value="phi">Phí năm thấp</option></select></label>
      <label class="cname">Tên thẻ<input type="search" name="ten" autocomplete="off" placeholder="Ví dụ: cashback"></label></div>
    <p class="conly" hidden></p><p class="hint ccount" role="status"></p><div class="cgrid"></div><button type="button" class="btn cmore">Xem thêm thẻ</button>${CARD_TEXT}</section>
    <section id="ma-mcc" class="mcc" hidden><h2 class="hq">Quẹt ở đâu thì được hoàn tiền?</h2><p class="hint">Mỗi nơi bán có một mã 4 số, gọi là MCC. Ngân hàng nhìn mã này để tính hoàn tiền.</p><div class="mcc-in"></div>${MCC_TEXT}</section>
    <div class="ctray" hidden><p></p><button type="button" class="btn gold" data-open>So sánh</button><button type="button" class="ctray-x" data-none>Bỏ chọn</button></div>
    <dialog class="cdlg" aria-labelledby="cdlgH"><header><h2 id="cdlgH">So sánh thẻ</h2><button type="button" data-close aria-label="Đóng">✕</button></header><div class="cdlg-in"></div></dialog>`;
  const $ = s => box.querySelector(s), grid = $(".cgrid"), more = $(".cmore"), tray = $(".ctray"), dlg = $(".cdlg"), num = (v, z) => typeof v === "number" ? v : z;
  /* bộ lọc và mục đang mở nằm sau dấu ?, không dùng dấu # */
  const addr = () => { const p = new URLSearchParams(Object.entries({ ...st, xem: mcc ? "mcc" : "" }).filter(([, v]) => v)).toString(); return location.pathname + (p ? `?${p}` : ""); };
  const go = m => { if (m !== mcc) { mcc = m; history.pushState(null, "", addr()); } tab(); };
  const tab = () => {
    const m = mcc;
    $("#ma-mcc").hidden = !m; $("#tim-the").hidden = m;
    box.querySelectorAll(".ctabs a").forEach(a => { const on = ("mcc" in a.dataset) === m; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
    tray.hidden = m || !picked.length;
    if (m && !mccOn) { mccOn = true; drawMcc($(".mcc-in"), all, (names, label) => { only = { names, label }; name = ""; st.nhu = st.nh = ""; shown = STEP; go(false); draw(); pick(); $(".ctabs").scrollIntoView(); }).catch(() => { mccOn = false; $(".mcc-in").innerHTML = '<div class="empty-box">Chưa tải được danh sách mã. Bạn tải lại trang nha.</div>'; }); }
  };
  const draw = () => {
    const w = flat(name).split(/\s+/).filter(Boolean), rank = new Map(all.map(c => [c, cardRank(c)]));
    const list = all.filter(c => (!only || only.names.includes(c.ten)) && (!st.nhu || c.nhu?.includes(st.nhu) && (st.nhu === "mien-phi" || !cardInfo(c).expired)) && (!st.nh || c.nh === st.nh) && w.every(x => flat(`${c.nh} ${c.ten} ${c.so || ""}`).includes(x)))
      .sort((a, b) => st.xep ? num(a.ptn, 1e12) - num(b.ptn, 1e12) || rank.get(a) - rank.get(b) : rank.get(a) - rank.get(b) || num(b.hmax, -1) - num(a.hmax, -1));
    box.querySelectorAll("[data-nhu]").forEach(b => b.setAttribute("aria-pressed", b.dataset.nhu === st.nhu));
    box.querySelectorAll("select").forEach(s => { s.value = st[s.name]; });
    if ($(".cname input").value !== name) $(".cname input").value = name;
    $(".conly").hidden = !only;
    $(".conly").innerHTML = only ? `Đang xem: <b>${esc(only.label)}</b> <button type="button" class="btn" data-clear>Xem tất cả thẻ</button>` : "";
    $(".ccount").textContent = `${list.length} thẻ`;
    grid.innerHTML = list.length ? list.slice(0, shown).map(c => cardBox(c, picked.includes(c.id), st.nhu)).join("") : `<div class="empty-box">Chưa có thẻ nào hợp với lựa chọn này. <button type="button" class="btn" data-clear>Bỏ lọc</button></div>`;
    more.hidden = list.length <= shown;
    history.replaceState(null, "", addr());
  };
  const pick = () => {
    box.querySelectorAll("[data-cmp]").forEach(b => { const on = picked.includes(b.dataset.cmp); b.setAttribute("aria-pressed", on); b.disabled = !on && picked.length === MAX; });
    $(".ctray p").textContent = picked.length === 1 ? "Chọn thêm 1 thẻ nữa" : `Đã chọn ${picked.length} thẻ`;
    $("[data-open]").disabled = picked.length < 2;
    tray.hidden = !picked.length;
  };
  const compare = () => {
    const cs = picked.map(id => all.find(c => c.id === id)), is = cs.map(cardInfo), no = "Chưa rõ";
    const rows = [["Đối chiếu với ngân hàng", (c, i) => esc(i.check) + (c.kiemgc ? `<br>${esc(c.kiemgc)}` : "")], ["Hoàn tới", (c, i) => i.pct && i.pays ? `<b class="big">${i.pct}</b>${i.kind === "Có hoàn tiền" ? "" : `<br>${esc(i.kind)}`}${i.expired ? "<br>Thể lệ hết hạn" : i.unsure ? "<br>Chưa xác nhận" : ""}` : esc(i.word)], ["Hoàn cho", (c, i) => esc(i.hoan || no)], ["Hoàn tối đa", (c, i) => i.pays ? [...i.cap, i.point].filter(Boolean).map(esc).join("<br>") : i.kind === "Không có" ? "Không có" : no], ["Phải chi", (c, i) => i.pays ? esc(i.min) : i.kind === "Không có" ? "Không có" : no],
      ["Phí năm", (c, i) => [i.fee, i.feeNote].filter(Boolean).map(esc).join("<br>")], ["Miễn phí năm", (c, i) => esc(i.free || (c.ptn === 0 ? "Luôn miễn phí" : no))], ["Lãi", (c, i) => esc(i.rate)], ["Điều kiện", (c, i) => esc(i.cond || no)], ["Phí ngoại tệ", c => esc(c.nt || no)]];
    $(".cdlg-in").innerHTML = `<table class="ctab n${cs.length}"><thead><tr>${cs.map(c => `<th scope="col"><small>${esc(c.nh)}</small>${esc(c.ten)}</th>`).join("")}</tr></thead>${rows.map(([k, f]) => `<tbody><tr><th colspan="${cs.length}" scope="rowgroup">${k}</th></tr><tr>${cs.map((c, n) => `<td>${f(c, is[n]).replace(/([^<])\/(tháng|năm|kỳ)/g, "$1<wbr>/$2")}</td>`).join("")}</tr></tbody>`).join("")}</table>`;
    dlg.showModal();
  };
  box.onclick = e => {
    const on = s => e.target.closest(s), n = on("[data-nhu]"), c = on("[data-cmp]");
    if (c) { const id = c.dataset.cmp; picked = picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id]; return pick(); }
    if (on("[data-none]")) { picked = []; return pick(); }
    if (on("[data-open]")) return compare();
    if (on("[data-close]") || e.target === dlg) return dlg.close();
    if (n) st.nhu = n.dataset.nhu; else if (on("[data-clear]")) { st.nhu = st.nh = name = ""; only = null; } else if (e.target === more) shown += STEP; else return;
    if (e.target !== more) shown = STEP;
    draw(); pick();
  };
  $(".cbar").onchange = e => { if (e.target.name === "ten") return; st[e.target.name] = e.target.value; shown = STEP; draw(); pick(); };
  $(".cname input").oninput = e => { name = e.target.value; shown = STEP; draw(); pick(); };
  $(".ctabs").addEventListener("click", e => { const a = e.target.closest("a"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); go("mcc" in a.dataset); });
  addEventListener("hashchange", () => { if (["tim-the", "ma-mcc"].includes(toi)) { const m = toi === "ma-mcc"; toi = ""; go(m); } });
  addEventListener("popstate", () => { if (location.hash) return; mcc = new URLSearchParams(location.search).get("xem") === "mcc"; tab(); history.replaceState(null, "", addr()); });
  draw(); tab();
}
/* tra MCC: gõ mã, ngành hàng hoặc tên thẻ, không cần dấu. Dữ liệu chỉ tải khi mở mục này. */
async function drawMcc(el, cards, openCards) {
  el.innerHTML = '<p class="hint" role="status">Đang tải danh sách mã…</p>';
  const list = await fetch(MCC_FILE).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }), N = 20, groups = [...new Set(list.map(m => m.nhom))], live = new Set(cards.map(c => c.ten)), diem = new Set(cards.filter(c => c.hoantien === "Hoàn bằng điểm").map(c => c.ten));
  const idx = list.map(m => flat([m.ma, m.ten, m.nhom, m.vd].filter(Boolean).join(" "))), who = list.map(m => flat([...m.hoan, ...m.loai].map(r => `${r.tenhien} ${r.the.join(" ")}`).join(" | ")));
  const inRange = (m, w) => { const [a, b] = m.ma.split("-"); return b && /^\d{4}$/.test(w) && +w >= +a && +w <= +b; };
  el.innerHTML = `<div class="cbar"><label class="mcc-q">Mã, ngành hàng hoặc tên thẻ<input type="search" autocomplete="off" placeholder="Ví dụ: siêu thị, 5411"></label><label>Nhóm<select><option value="">Tất cả</option>${groups.map(g => `<option>${esc(g)}</option>`).join("")}</select></label></div><p class="hint" role="status"></p><div class="mcc-l"></div><button type="button" class="btn cmore">Xem thêm mã</button>`;
  const inp = el.querySelector("input"), sel = el.querySelector("select"), out = el.querySelector(".mcc-l"), more = el.querySelector(".cmore");
  let hit = [], shown = N;
  const rule = (r, pay) => {
    const names = r.the.filter(t => live.has(t));
    return `<li><b>${esc(r.tenhien)}</b>${pay && r.muc ? `<span class="muc">${esc(r.muc)}${names.length && names.every(t => diem.has(t)) ? " <small>bằng điểm</small>" : ""}</span>` : ""}${[pay ? r.dieukien : r.ghichu].filter(Boolean).map(t => `<p>${esc(t)}</p>`).join("")}<p class="mcc-go">${names.length ? `<button type="button" data-the="${esc(names.join("|"))}" data-ten="${esc(r.tenhien)}">Xem thẻ</button>` : ""}${/^https?:/.test(r.nguon || "") ? `<a href="${esc(r.nguon)}"${outLink(r.nguon)}>Thể lệ</a>` : ""}</p></li>`;
  };
  const body = m => `${m.luuy ? `<p class="mcc-note">${esc(m.luuy)}</p>` : ""}${m.hoan.length ? `<h3>Thẻ có hoàn</h3><ul>${m.hoan.map(r => rule(r, true)).join("")}</ul>` : ""}${m.loai.length ? `<h3>Thẻ không tính mã này</h3><ul>${m.loai.map(r => rule(r)).join("")}</ul>` : ""}${m.hoan.length || m.loai.length ? "" : "<p>Chưa thấy thể lệ nào nhắc tới mã này.</p>"}`;
  const show = () => {
    out.innerHTML = hit.slice(0, shown).map(m => `<details data-ma="${esc(m.ma)}"><summary><b>${esc(m.ma)}</b><span>${esc(m.ten)}<small>${esc(m.vd || m.nhom)}</small></span><em>${[m.hoan.length ? `${m.hoan.length} hoàn` : "", m.loai.length ? `${m.loai.length} loại` : ""].filter(Boolean).join(" · ") || "Chưa có thẻ"}</em></summary><div></div></details>`).join("");
    more.hidden = hit.length <= shown;
  };
  const draw = () => {
    const f = flat(inp.value).trim(), w = f.split(/\s+/).filter(Boolean);
    hit = list.filter((m, i) => (!sel.value || m.nhom === sel.value) && (!w.length || inRange(m, f) || w.every(x => idx[i].includes(x)) || (!/^\d+$/.test(f) && who[i].includes(f))));
    shown = N;
    el.querySelector("p").textContent = hit.length ? `${hit.length} mã` : "Không thấy mã nào. Bạn thử chữ khác nha.";
    show();
  };
  out.addEventListener("toggle", e => { const d = e.target, div = d.lastElementChild; if (d.open && !div.innerHTML) div.innerHTML = body(list.find(m => m.ma === d.dataset.ma)); }, true);
  out.onclick = e => { const b = e.target.closest("[data-the]"); if (b) openCards(b.dataset.the.split("|"), b.dataset.ten); };
  more.onclick = e => { e.stopPropagation(); shown += N; show(); };
  inp.oninput = sel.onchange = draw; draw();
}

/* ---------- nhảy tới mục mà thanh địa chỉ không có dấu # ----------
   Link tới mục vẫn viết #ten-muc. Bấm trong trang thì cuộn tới, sang trang khác thì nhớ tên mục rồi mở địa chỉ sạch.
   Link # cũ đã lưu hay chia sẻ vẫn tới đúng chỗ, tới nơi thì bỏ dấu #. */
let toi = "";
function layMuc() {
  if (location.href.includes("#")) {
    try { toi = decodeURIComponent(location.hash.slice(1)); } catch { toi = location.hash.slice(1); }
    history.replaceState(history.state, "", location.pathname + location.search);
  }
}
const cuonToi = (id, behavior = "auto") => { const el = id ? document.getElementById(id) : null; el?.scrollIntoView({ behavior }); return el; };
try { toi = sessionStorage.getItem("vv-toi") || ""; sessionStorage.removeItem("vv-toi"); } catch {}
layMuc();
addEventListener("hashchange", () => { layMuc(); cuonToi(toi); });
document.addEventListener("click", e => {
  const a = e.target.closest("a[href*='#']");
  if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === "_blank" || a.origin !== location.origin || a.hash.length < 2) return;
  const id = decodeURIComponent(a.hash.slice(1)), path = p => p.replace(/(index)?\.html$/, "");
  if (path(a.pathname) === path(location.pathname)) {
    const el = cuonToi(id); if (!el) return;
    e.preventDefault();
    if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
    el.focus({ preventScroll: true });
    return;
  }
  try { sessionStorage.setItem("vv-toi", id); } catch { return; }
  e.preventDefault(); location.href = a.pathname + a.search;
});

/* ---------- khởi động theo trang ---------- */
({ home: initHome, search: initSearch, review: initReview, product: initProduct, guide: () => renderChrome(), blog: initBlog, homes: initHomes, jobs: initJobs, cards: initCards, legal: () => renderChrome() })[document.body.dataset.page]?.();
/* ảnh tải xong làm trang dài ra thì cuộn lại cho đúng chỗ, trừ khi người đọc đã tự cuộn */
if (cuonToi(toi, "instant")) {
  const muc = toi, thoi = new AbortController();
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => thoi.abort(), { signal: thoi.signal, passive: true }));
  addEventListener("load", () => { cuonToi(muc, "instant"); thoi.abort(); }, { signal: thoi.signal });
}
