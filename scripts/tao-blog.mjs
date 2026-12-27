/* Tạo blog tĩnh: đọc bai-viet/*.md, viết ra blog/<tên-file>.html, blog.html và cập nhật sitemap.xml.
   Chạy:  node scripts/tao-blog.mjs                      (chạy lại sau mỗi lần sửa bài hoặc sửa BLOG)
          node scripts/tao-blog.mjs --nhap=<thư mục>     (xem thử bài nháp, viết ra thư mục khác)
   Cách viết một bài: xem mục "Blog" trong README.md. */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, cpSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DRAFT_DIR = (process.argv.find(a => a.startsWith("--nhap=")) || "").slice(7);
const OUT = DRAFT_DIR || ROOT;
const SITE = "https://vunven.com";
const read = f => readFileSync(join(ROOT, f), "utf8").replace(/\r\n/g, "\n");
const write = (f, s) => { mkdirSync(dirname(join(OUT, f)), { recursive: true }); writeFileSync(join(OUT, f), s.replace(/\r?\n/g, "\r\n")); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fail = m => { console.error("LỖI: " + m); process.exit(1); };

/* ---------- dữ liệu có sẵn của trang ---------- */
const grab = (code, names) => new Function("window", `${code};return {${names}}`)({});
const { PERSONAS, REAL } = new Function("window", `${read("assets/data.js")};${read("assets/prices.js")};return {PERSONAS, REAL: window.LIVE_PRICES}`)({});
let noiDung = read("assets/noi-dung.js");
const { BLOG, PINNED_LABEL } = grab(noiDung, "BLOG, PINNED_LABEL");
const appJs = read("assets/app.js");
const videoEmbed = new Function(`${/function videoEmbed[\s\S]*?\n}/.exec(appJs)[0]}; return videoEmbed`)();
const VER = (/style\.css\?v=(\d+)/.exec(read("index.html")) || [])[1] || "1";

const vnDate = d => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d || ""); if (!m) fail(`ngày phải có dạng 29/12/2026, đang là "${d}"`); return `${m[3]}-${m[2]}-${m[1]}`; };
const priceDate = REAL.updatedAt.slice(0, 10).split("-").reverse().join("/");
const livePrice = id => {
  const v = Object.values(REAL.items[id] || {}).map(x => x.price).filter(Boolean);
  if (!v.length) fail(`không có giá thật cho sản phẩm "${id}"`);
  return Math.min(...v).toLocaleString("vi-VN") + "₫";
};
/* {{mua:id|Tên món}} → link tiếp thị mở thẳng món đó trên sàn, lấy từ assets/prices.js */
const buyLink = (id, text) => {
  const o = REAL.items[id] || {}, link = (o.tiktok || Object.values(o)[0] || {}).link;
  if (!link) fail(`không có link mua cho sản phẩm "${id}"`);
  return `[${text}](${link})`;
};
const imgPath = n => /^https?:|\//.test(n) ? n : `assets/img/${n}.jpg`;
const abs = p => /^https?:/.test(p) ? p : `${SITE}/${p}`;

/* ---------- markdown rút gọn ---------- */
const slugify = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const inline = s => esc(s)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const buy = /shorten\.asia|isclix|shope\.ee|s\.shopee|s\.lazada/.test(u);
    return `<a href="${u}"${/^https?:/.test(u) ? ` target="_blank" rel="${buy ? "nofollow sponsored noopener" : "noopener"}"` : ""}>${t}</a>`;
  })
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");

function blocks(md) {
  const out = [], L = md.split("\n");
  for (let i = 0; i < L.length;) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    const take = re => { const a = []; while (i < L.length && re.test(L[i])) a.push(L[i++]); return a; };
    if (/^## /.test(l)) { out.push({ t: "h2", s: l.slice(3).trim() }); i++; }
    else if (/^### /.test(l)) { out.push({ t: "h3", s: l.slice(4).trim() }); i++; }
    else if (/^- /.test(l)) out.push({ t: "ul", a: take(/^- /).map(x => x.slice(2)) });
    else if (/^\d+\. /.test(l)) out.push({ t: "ol", a: take(/^\d+\. /).map(x => x.replace(/^\d+\. /, "")) });
    else if (/^\|/.test(l)) out.push({ t: "table", a: take(/^\|/).filter(x => !/^\|[\s:|-]+\|$/.test(x)).map(x => x.trim().slice(1, -1).split("|").map(c => c.trim())) });
    else if (/^> /.test(l)) out.push({ t: "tip", s: take(/^> /).map(x => x.slice(2)).join(" ") });
    else if (/^\{\{video\}\}/.test(l)) { out.push({ t: "video" }); i++; }
    else if (/^\{\{hinh:/.test(l)) { const m = /^\{\{hinh:([\w-]+)\}\}\s*(.*)$/.exec(l); if (!m) fail(`viết sai: ${l}`); out.push({ t: "hinh", f: m[1], s: m[2] }); i++; }
    else if (/^\{\{mon:/.test(l)) { const m = /^\{\{mon:([\w-]+)\}\}\s*(.+)$/.exec(l); if (!m) fail(`viết sai: ${l}`); out.push({ t: "mon", id: m[1], s: m[2] }); i++; }
    else out.push({ t: "p", s: take(/^(?!#|- |\d+\. |\||> |\{\{(?:video|hinh:|mon:)|\s*$)/).join(" ") });
  }
  return out;
}

function render(list, post) {
  let h = "";
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (b.t === "h2") {
      h += `<h2 id="${slugify(b.s)}">${inline(b.s)}</h2>\n`;
      const two = list.slice(i + 1, i + 5);   /* "### Ưu điểm" + list, "### Nhược điểm" + list → hai cột */
      if (two.length === 4 && two[0].t === "h3" && two[1].t === "ul" && two[2].t === "h3" && two[3].t === "ul" && /^ưu/i.test(two[0].s)) {
        h += `<div class="proscons">${[0, 2].map(k => `<div><b>${inline(two[k].s)}</b><ul>${two[k + 1].a.map(x => `<li>${inline(x)}</li>`).join("")}</ul></div>`).join("")}</div>\n`;
        i += 4;
      } else if (/^hỏi nhanh/i.test(b.s)) {    /* đoạn "**Câu hỏi?** Trả lời" → bấm để mở */
        h += `<div class="faq">`;
        while (list[i + 1] && list[i + 1].t === "p") {
          const m = /^\*\*(.+?)\*\*\s*(.+)$/.exec(list[++i].s); if (!m) fail(`${post.slug}: phần hỏi đáp phải viết "**Câu hỏi?** Trả lời"`);
          h += `<details><summary>${inline(m[1])}</summary><p>${inline(m[2])}</p></details>`;
        }
        h += `</div>\n`;
      }
    }
    else if (b.t === "h3") h += `<h3>${inline(b.s)}</h3>\n`;
    else if (b.t === "p") h += `<p>${inline(b.s)}</p>\n`;
    else if (b.t === "tip") h += `<p class="g-tip">${inline(b.s)}</p>\n`;
    else if (b.t === "video") h += videoHTML(post);
    else if (b.t === "hinh") h += `<figure class="hinh">${svg(b.f)}${b.s ? `<figcaption>${inline(b.s)}</figcaption>` : ""}</figure>\n`;
    else if (b.t === "mon") h += `<div class="mon"><img src="${esc(photo(b.id))}" alt="${esc(byId(b.id).name)}" width="132" height="132" loading="lazy"><p>${inline(b.s)}</p></div>\n`;
    else if (b.t === "table") h += `<div class="tbl"><table${b.a[0].length < 4 ? ' style="min-width:0"' : ""}><thead><tr>${b.a[0].map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${b.a.slice(1).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>\n`;
    else h += `<${b.t}>${b.a.map(x => `<li>${inline(x)}</li>`).join("")}</${b.t}>\n`;
  }
  return h;
}

/* hình vẽ: chèn thẳng SVG vào trang để chữ dùng đúng font của web */
function svg(name) {
  const f = `assets/img/blog/${name}.svg`;
  if (!existsSync(join(ROOT, f))) fail(`thiếu hình ${f}`);
  return read(f).trim();
}
/* ảnh thật của sản phẩm có trên web */
function byId(id) { return PERSONAS.flatMap(p => p.products).find(p => p.id === id) || fail(`không có sản phẩm "${id}"`); }
function photo(id) { return byId(id).photo || fail(`sản phẩm "${id}" chưa có ảnh thật`); }

/* chỉ hiện ảnh bìa, bấm vào mới tải video (assets/app.js lo phần bấm) */
function videoHTML(p) {
  const v = videoEmbed(p.video);
  if (!v) fail(`${p.slug}: "video" phải là link YouTube hoặc TikTok đầy đủ`);
  if (!p.kenh) fail(`${p.slug}: có video thì phải ghi "kenh" (tên kênh)`);
  const pic = v.thumb || imgPath(p.anh);
  return `<figure class="vid${v.tall ? " tall" : ""}"><button type="button" class="ph" data-video="${esc(v.src)}" data-tall="${v.tall}" aria-label="Xem video: ${esc(p.tieu_de)}"><img src="${esc(pic)}" alt="" loading="lazy"><span class="play" aria-hidden="true">▶</span></button><figcaption>Video: <a href="${esc(p.video)}" target="_blank" rel="noopener">${esc(p.kenh)}</a></figcaption></figure>\n`;
}

/* ---------- khung trang ---------- */
const page = ({ base, title, desc, url, img, type, extra = "", body }) => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
${base ? `<base href="${base}">\n` : ""}<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css?v=${VER}">
<link rel="icon" href="assets/favicon.svg?v=${VER}" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icon-512.png">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${DRAFT_DIR ? "noindex" : "index,follow,max-image-preview:large"}">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:type" content="${type}">
<meta property="og:locale" content="vi_VN">
<meta property="og:site_name" content="Vun Vén">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary_large_image">
${extra}</head>
<body data-page="blog">
<div id="site-header"></div>
<main>
${body}
</main>
<div id="site-footer"></div>
<script src="assets/data.js?v=${VER}"></script>
<script src="assets/prices.js"></script>
<script src="assets/app.js?v=${VER}"></script>
</body>
</html>
`;

/* ---------- khung hoàn tiền cuối mỗi bài: lấy mức hoàn từ các ô data-muc ở trang chủ để hai chỗ luôn khớp ---------- */
const HOAN = "https://hoantien.vunven.com";
const home = read("index.html"), muc = k => (new RegExp(`data-muc="${k}">([^<]+)<`).exec(home) || fail(`không đọc được mức hoàn "${k}" trong index.html`))[1];
const cashbackCard = `<aside class="cashback-card" aria-label="Hoàn tiền" style="margin:32px 0 16px">
<div class="cb-main">
<div class="cb-row"><h2>Bạn muốn được hoàn tiền?</h2></div>
<p style="margin:6px 0 10px">Trước khi mua, bạn dán link món hàng vào trang hoàn tiền rồi mua qua link mới.</p>
<div class="cb-offer"><span class="big">Tới ${muc("tiktok")}</span><span>ở TikTok Shop</span></div>
<p class="cb-rates">Lazada tới ${muc("lazada")} · Shopee tới ${muc("shopee")}</p>
<p class="cb-note">Hoàn 45% hoa hồng sàn, không phải 45% giá đơn</p>
</div>
<a class="cb-cta" href="${HOAN}">Dán link nhận hoàn</a>
</aside>
`;

/* ---------- đọc và viết từng bài ---------- */
const NEED = ["tieu_de", "mo_ta", "loai", "ngay", "anh"];
const src = join(ROOT, "bai-viet");
const posts = (existsSync(src) ? readdirSync(src) : []).filter(f => f.endsWith(".md")).map(f => {
  const raw = read(`bai-viet/${f}`), m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  if (!m) fail(`${f}: thiếu phần thông tin giữa hai dòng ---`);
  const p = { slug: f.slice(0, -3), body: m[2] };
  for (const l of m[1].split("\n")) { const k = /^(\w+):\s*(.*)$/.exec(l); if (k) p[k[1]] = k[2].trim(); }
  for (const k of NEED) if (!p[k]) fail(`${f}: thiếu "${k}"`);
  if (/shorten\.asia|isclix|shope\.ee|s\.shopee|s\.lazada/.test(raw) || /\{\{mua:/.test(raw)) p.tiep_thi = "co";   /* có link tiếp thị thì luôn báo */
  if (!/^[a-z0-9-]+$/.test(p.slug)) fail(`${f}: tên file chỉ dùng chữ thường không dấu, số và gạch nối`);
  return p;
}).filter(p => DRAFT_DIR || p.nhap !== "co");

/* "doc_tiep: slug, slug" ở đầu bài → khối "Đọc tiếp". Bài chưa đăng thì tự bỏ qua. */
const titleOf = s => (posts.find(p => p.slug === s) || {}).tieu_de || (BLOG.find(b => (b.url || "").replace(/^blog\/|\.html$/g, "") === s) || {}).title;
const related = p => {
  const a = (p.doc_tiep || "").split(",").map(s => s.trim()).filter(s => s && s !== p.slug && titleOf(s));
  return a.length ? `<nav class="art-toc" aria-label="Đọc tiếp"><b>Đọc tiếp</b><ol>${a.map(s => `<li><a href="${BLOG.some(b => b.url === s) ? s : `blog/${s}`}">${esc(titleOf(s))}</a></li>`).join("")}</ol></nav>\n` : "";
};
for (const p of posts) {
  const md = p.body.replace(/\{\{gia:([\w-]+)\}\}/g, (_, id) => livePrice(id)).replace(/\{\{mua:([\w-]+)\|([^}]+)\}\}/g, (_, id, t) => buyLink(id, t.trim())).replace(/\{\{ngay_gia\}\}/g, priceDate);
  if (!DRAFT_DIR && /CẦN KIỂM TRA/.test(md)) fail(`${p.slug}: còn chỗ ghi CẦN KIỂM TRA`);
  if (/\{\{(gia|mua)/.test(md)) fail(`${p.slug}: viết sai {{gia:id}} hoặc {{mua:id|Tên món}}`);
  for (const [, s] of md.matchAll(/\]\(blog\/([\w-]+)/g)) if (!posts.some(x => x.slug === s)) fail(`${p.slug}: có link tới bài "${s}" chưa đăng`);
  const list = blocks(md), url = `${SITE}/blog/${p.slug}`;
  if (p.video && !list.some(b => b.t === "video")) list.splice(list.findIndex(b => b.t === "p") + 1, 0, { t: "video" });
  const first = list.findIndex(b => b.t === "p") + 1;
  const heads = list.filter(b => b.t === "h2"), upd = p.cap_nhat || p.ngay;
  const mins = Math.max(1, Math.round(md.split(/\s+/).length / 220));
  const toc = heads.length > 3 ? `<nav class="art-toc" aria-label="Mục lục"><b>Trong bài</b><ol>${heads.map(b => `<li><a href="blog/${p.slug}#${slugify(b.s)}">${inline(b.s)}</a></li>`).join("")}</ol></nav>\n` : "";
  /* các câu lưu ý gom hết xuống cuối bài */
  const notes = [/\{\{gia:/.test(p.body) && `Giá lấy ở TikTok Shop ngày ${priceDate}, lúc bạn đọc có thể đã khác.`, p.tiep_thi === "co" && "Bài có link tiếp thị liên kết. Giá bạn trả không đổi, mình có thể nhận hoa hồng."].filter(Boolean).join(" ");
  const note = notes ? `<p class="g-note">${notes}</p>\n` : "";
  const [btn, href] = (p.nut || "").split("|").map(x => x.trim());
  const buy = /^https?:/.test(href || "") && !/^https:\/\/([\w-]+\.)?vunven\.com/.test(href);
  const cta = btn && href && !href.startsWith(HOAN) ? `<div class="cta-box"><a class="btn dark" href="${esc(href)}"${buy ? ' target="_blank" rel="nofollow sponsored noopener"' : ""}>${esc(btn)}</a></div>\n` : "";
  const cover = imgPath(p.anh);
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: p.tieu_de, description: p.mo_ta, image: [abs(cover)], mainEntityOfPage: url, datePublished: vnDate(p.ngay), dateModified: vnDate(upd), inLanguage: "vi-VN", articleSection: p.loai,
      author: { "@type": "Organization", name: "Vun Vén" }, publisher: { "@type": "Organization", name: "Vun Vén", logo: { "@type": "ImageObject", url: `${SITE}/assets/icon-512.png` } } },
    { "@type": "BreadcrumbList", itemListElement: [["Trang chủ", `${SITE}/`], ["Blog", `${SITE}/blog`], [p.tieu_de, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) } ] };
  write(`blog/${p.slug}.html`, page({
    base: "../", title: (t => t.length > 52 ? t : `${t} | Vun Vén`)(p.tieu_de_tim || p.tieu_de), desc: p.mo_ta, url, img: abs(cover), type: "article",
    extra: `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n`,
    body: `<article class="guide wrap">
<nav class="crumbs" aria-label="Đường dẫn"><a href="./">Trang chủ</a> <span>/</span> <a href="blog">Blog</a> <span>/</span> <span aria-current="page">${esc(p.loai)}</span></nav>
<h1>${esc(p.tieu_de)}</h1>
<p class="meta">Vun Vén · Cập nhật <time datetime="${vnDate(upd)}">${upd}</time> · Đọc khoảng ${mins} phút</p>
${p.video ? "" : `<figure class="art-cover"><img src="${esc(cover)}" alt="${esc(p.anh_mo_ta || "")}" width="1200" height="750" fetchpriority="high"></figure>\n`}<div class="prose">
${render(list.slice(0, first), p)}${toc}${render(list.slice(first), p)}${cta}${related(p)}</div>
${cashbackCard}${note}</article>` }));
}

/* ---------- thêm bài mới vào BLOG trong assets/noi-dung.js (bài đã có thì chỉ sửa tên, tóm tắt, ngày; giữ nguyên ghim) ---------- */
const listAll = BLOG.map(b => ({ ...b }));
for (const p of posts) {
  const url = `blog/${p.slug}`, data = { title: p.tieu_de, desc: p.mo_ta, kind: p.loai, date: p.ngay, url, cover: p.anh, ...(p.video ? { video: p.video, channel: p.kenh } : {}) };
  const old = listAll.find(b => b.url === url);
  old ? Object.assign(old, data) : listAll.push(data);
}
const gone = listAll.filter(b => /^blog\//.test(b.url || "") && !existsSync(join(OUT, `${b.url}.html`)));
if (gone.length) fail(`BLOG còn bài không có file: ${gone.map(b => b.url).join(", ")}`);
listAll.sort((a, b) => vnDate(b.date).localeCompare(vnDate(a.date)));
if (!DRAFT_DIR && posts.length) {
  const lit = b => `  { ${Object.entries(b).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(",\n    ")} }`;
  noiDung = noiDung.replace(/const BLOG = \[[\s\S]*?\n\];/, () => `const BLOG = [\n${listAll.map(lit).join(",\n")}\n];`);
  write("assets/noi-dung.js", noiDung);
}

/* ---------- trang danh sách /blog ---------- */
const top = listAll.filter(b => b.pinned).slice(0, 3);
const card = b => {
  const v = videoEmbed(b.video), img = b.cover ? imgPath(b.cover) : v ? v.thumb : "";
  return `<article class="post"><a class="ph" href="${esc(b.url)}" tabindex="-1" aria-hidden="true">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ""}${top.includes(b) ? `<span class="pbadge">${esc(PINNED_LABEL)}</span>` : ""}${v ? '<span class="play" aria-hidden="true">▶</span>' : ""}</a><a class="b" href="${esc(b.url)}"><span class="kicker">${esc(b.kind || "Review")}</span><h2>${esc(b.title)}</h2>${b.desc ? `<p>${esc(b.desc)}</p>` : ""}<div class="m">${[b.channel && `Video: ${b.channel}`, b.date].filter(Boolean).map(esc).join(" · ")}</div></a></article>`;
};
write("blog.html", page({
  title: "Vun vén kinh nghiệm: mua khôn, hoàn tiền, review đồ", desc: "Hướng dẫn mua online, nhận hoàn tiền và review đồ. Nói cả khi không nên mua.",
  url: `${SITE}/blog`, img: `${SITE}/assets/img/hero-1.jpg`, type: "website",
  body: `<div class="wrap blog-list">
<nav class="crumbs" aria-label="Đường dẫn"><a href="./">Trang chủ</a> <span>/</span> <span aria-current="page">Blog</span></nav>
<h1><i class="ti t-blog" data-i="blog"></i>Vun vén kinh nghiệm</h1>
<p class="lead">Mua khôn, nhận hoàn tiền, review đồ. Nói cả khi không nên mua.</p>
<div class="posts">
${[...top, ...listAll.filter(b => !top.includes(b))].filter(b => b.url).map(card).join("\n")}
</div>
</div>` }));

/* ---------- sitemap ---------- */
let map = read("sitemap.xml").replace(/\s*<url><loc>https:\/\/vunven\.com\/blog[^<]*<\/loc>.*?<\/url>/g, "");
const newest = listAll.map(b => vnDate(b.date)).sort().pop();
const urls = [`  <url><loc>${SITE}/blog</loc><lastmod>${newest}</lastmod></url>`, ...posts.map(p => `  <url><loc>${SITE}/blog/${p.slug}</loc><lastmod>${vnDate(p.cap_nhat || p.ngay)}</lastmod></url>`)];
write("sitemap.xml", map.replace("</urlset>", urls.join("\n") + "\n</urlset>"));

if (DRAFT_DIR) for (const f of ["assets"]) cpSync(join(ROOT, f), join(OUT, f), { recursive: true });
console.log(`Xong: ${posts.length} bài trong blog/, ${listAll.length} bài trong danh sách /blog.`);
