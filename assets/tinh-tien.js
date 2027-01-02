/* Công thức và giao diện của 3 trang tính tiền. Số liệu kiểm ngày 02/01/2027, đổi luật thì sửa ở LUAT. */
(function (g) {
"use strict";
const LUAT = {
  // Luật Thuế TNCN 109/2025/QH15, điều 9 và 10
  bac: [[10e6, .05], [30e6, .10], [60e6, .20], [100e6, .30], [Infinity, .35]],
  banThan: 15.5e6, phuThuoc: 6.2e6,
  nld: { xh: .08, yt: .015, tn: .01 }, dn: { xh: .17, yt: .03, tn: .01, congDoan: .02 },
  tnld: d => d < new Date(2027, 1, 1) ? .005 : .003,      // quỹ tai nạn lao động: 0,5%, từ 01/02/2027 còn 0,3%
  tranXH: 20 * 2.53e6,                                     // Nghị định 161/2026
  vung: { 1: 5.7e6, 2: 5.08e6, 3: 4.45e6, 4: 4.04e6 },     // Nghị định 399/2026
  noi: { hn: [12, 14e6], hcm: [10, 14e6], hp: [12, 14e4], qn: [12, 14e4], ls: [12, 14e4], tq: [11, 14e4], ct: [12, 14e4, 1], lc: [12, 14e4, 1], cb: [12, 14e4, 1], sl: [12, 14e4, 1], hti: [11, 14e4, 1], khac: [10, 14e4] },
  duongBo: 1.56e6, dangKiem: 46000 * 1.1 + 40000, tnds: { 5: 437000 * 1.1, 7: 794000 * 1.1 },
  truocBaNha: .005
};

/* ---- lương ---- */
function thue(tn) { let t = 0, duoi = 0; const ct = []; for (const [tren, s] of LUAT.bac) { if (tn <= duoi) break; const p = Math.min(tn, tren) - duoi; ct.push([s, p * s]); t += p * s; duoi = tren; } return { t, ct }; }
function tuGross(gross, { vung = 1, pt = 0, luongBH = null, ngay = new Date() } = {}) {
  const goc = luongBH == null ? gross : Math.min(luongBH, gross), bh = Math.min(goc, LUAT.tranXH), bt = Math.min(goc, 20 * LUAT.vung[vung]);
  const xh = bh * LUAT.nld.xh, yt = bh * LUAT.nld.yt, tn = bt * LUAT.nld.tn, truoc = gross - xh - yt - tn;
  const giam = LUAT.banThan + pt * LUAT.phuThuoc, chiu = Math.max(0, truoc - giam), th = thue(chiu);
  const ctyBH = bh * (LUAT.dn.xh + LUAT.tnld(ngay) + LUAT.dn.yt) + bt * LUAT.dn.tn, ctyCD = bh * LUAT.dn.congDoan;
  return { gross, xh, yt, tn, truoc, giam, chiu, thue: th.t, bac: th.ct, net: truoc - th.t, ctyBH, ctyCD, cty: gross + ctyBH + ctyCD };
}
function tuNet(net, o) { let a = 0, b = net * 2 + 1e6; for (let i = 0; i < 90; i++) { const m = (a + b) / 2; tuGross(m, o).net < net ? a = m : b = m; } return tuGross(Math.round(b), o); }

/* ---- vay: goc = "giam" (gốc chia đều, lãi theo dư nợ) hoặc "deu" (mỗi tháng trả bằng nhau) ---- */
function vay(P, thang, r1, n1, r2, kieu) {
  let no = P, lai = 0, dau = 0, sau = 0, cao = 0; const gocDeu = P / thang; let tra = 0, cu = null;
  for (let k = 1; k <= thang; k++) {
    const r = (k <= n1 ? r1 : r2) / 1200, l = no * r;
    if (kieu === "deu" && r !== cu) { const con = thang - k + 1; tra = r ? no * r / (1 - Math.pow(1 + r, -con)) : no / con; cu = r; }
    const t = kieu === "deu" ? tra : gocDeu + l;
    no -= t - l; lai += l; if (k === 1) dau = t; if (k === n1 + 1) sau = t; if (t > cao) cao = t;
  }
  return { dau, sau: sau || dau, cao, lai, du: no };
}

/* ---- lăn bánh ---- */
function lanBanh({ gia, tb, bien, cho, khac = 0 }) { const k = { truocBa: gia * tb / 100, bien, tnds: LUAT.tnds[cho], duongBo: LUAT.duongBo, dangKiem: LUAT.dangKiem, khac }; k.phi = Object.values(k).reduce((a, b) => a + b, 0); k.tong = gia + k.phi; return k; }

/* ---- khi nào mua được nhà ---- */
function muaNha(o) {
  const he = vay(1, o.nam * 12, o.r1, o.n1, o.r2, o.kieu).cao;
  let S = o.co; const du0 = o.thu - o.chi;
  const xet = m => {
    const gia = o.gia * Math.pow(1 + o.tangNha / 100, m / 12), h = Math.pow(1 + o.tangLuong / 100, Math.floor(m / 12));
    const thu = o.thu * h, chi = o.chi * h, can = gia * (1 + LUAT.truocBaNha) + o.them + o.phong * chi;
    const P = Math.max(0, can - S), P1 = gia * o.vayToi / 100, P2 = thu * o.ganh / 100 / he;
    return { m, gia, thu, chi, P, S, duTien: P <= P1 + 1, duTra: P <= P2 + 1, thieuCoc: Math.max(0, P - P1) };
  };
  let dau = null, x;
  for (let m = 0; m <= 480; m++) {
    x = xet(m); if (!dau) dau = x;
    if (x.duTien && x.duTra) return { ok: true, ...x, he };
    S = S * (1 + o.gui / 1200) + (x.thu - x.chi); if (S < 0 && du0 <= 0) break;
  }
  return { ok: false, dau, cuoi: x, he };
}
function giaVuaSuc(o) { let a = 0, b = 1e12; for (let i = 0; i < 70; i++) { const m = (a + b) / 2, d = muaNhaNgay({ ...o, gia: m }); d ? a = m : b = m; } return a; }
function muaNhaNgay(o) { const he = vay(1, o.nam * 12, o.r1, o.n1, o.r2, o.kieu).cao, P = Math.max(0, o.gia * (1 + LUAT.truocBaNha) + o.them + o.phong * o.chi - o.co); return P <= o.gia * o.vayToi / 100 && P <= o.thu * o.ganh / 100 / he; }

const API = { LUAT, thue, tuGross, tuNet, vay, lanBanh, muaNha, giaVuaSuc, muaNhaNgay };
if (typeof module !== "undefined") { module.exports = API; return; }

/* ---- giao diện ---- */
const f = document.getElementById("tinh"), ra = document.getElementById("ket-qua"); if (!f || !ra) return;
const d = n => Math.round(n).toLocaleString("vi-VN") + "₫";
const gon = n => { n = Math.round(n); if (n >= 1e9) return (Math.round(n / 1e7) / 100).toLocaleString("vi-VN") + " tỷ"; if (n >= 1e6) return (Math.round(n / 1e5) / 10).toLocaleString("vi-VN") + " triệu"; return n.toLocaleString("vi-VN") + "₫"; };
const pt = n => n.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + "%";
const so = n => { const s = f.elements[n].value.trim(); return f.elements[n].dataset.tien != null ? +s.replace(/\D/g, "") || 0 : Math.max(0, parseFloat(s.replace(",", ".")) || 0); };
const chu = n => f.elements[n].value;
const kep = (v, a, b) => Math.min(b, Math.max(a, v));
const dong = (a, b, c) => `<div${c ? ' class="tong"' : ""}><dt>${a}</dt><dd>${b}</dd></div>`;
const thoi = m => { const n = Math.floor(m / 12), t = m % 12; return [n && n + " năm", t && t + " tháng"].filter(Boolean).join(" ") || "0 tháng"; };

const TRANG = {
  xe() {
    const gia = so("gia"), L = lanBanh({ gia, tb: so("tb"), bien: LUAT.noi[chu("noi")][1], cho: +chu("cho"), khac: so("khac") });
    const P = gia * kep(so("vay"), 0, 100) / 100, n = Math.round(kep(so("nam"), 1, 10) * 12), n1 = Math.min(n, Math.round(so("n1"))), V = vay(P, n, so("r1"), n1, so("r2"), chu("kieu"));
    const deu = chu("kieu") === "deu";
    return `<div class="to"><span>Tổng tiền để xe ra đường</span><strong>${d(L.tong)}</strong><p>${P ? `Bạn cần có sẵn <b>${d(L.tong - P)}</b>, phần còn lại vay ngân hàng.` : "Bạn trả hết một lần, không vay."}</p></div><div class="chi"><h3>Tiền lăn bánh</h3><dl>`
      + dong("Giá xe", d(gia)) + dong(`Lệ phí trước bạ ${pt(so("tb"))}`, d(L.truocBa)) + dong("Biển số", d(L.bien)) + dong("Bảo hiểm bắt buộc 1 năm", d(L.tnds)) + dong("Phí đường bộ 1 năm", d(L.duongBo)) + dong("Hồ sơ, giấy đăng kiểm xe mới", d(L.dangKiem)) + (L.khac ? dong("Bảo hiểm thân vỏ, khoản khác", d(L.khac)) : "") + dong("Cộng thêm ngoài giá xe", d(L.phi), 1) + `</dl>` + (LUAT.noi[chu("noi")][2] && chu("may") !== "dien" ? `<p class="bao">Lệ phí trước bạ của nơi này mình lấy theo trang mua bán xe, chưa đối chiếu được với văn bản của tỉnh. Bạn hỏi cơ quan thuế rồi sửa ở phần Chỉnh thêm nếu khác.</p>` : "")
      + (P ? `<h3>Tiền trả ngân hàng</h3><dl>` + dong("Số tiền vay", d(P)) + dong(deu ? "Mỗi tháng lúc ưu đãi" : "Tháng đầu tiên", d(V.dau)) + (n1 < n ? dong(deu ? "Mỗi tháng khi hết ưu đãi" : "Tháng đầu sau ưu đãi", d(V.sau), 1) : "") + dong(`Tổng tiền lãi ${thoi(n)}`, d(V.lai)) + `</dl><p class="bao">Lấy <b>${d(V.cao)}</b> mỗi tháng làm mốc để xem có kham nổi không. Đây là tháng phải trả nhiều nhất, chưa tính xăng, chỗ đậu và bảo dưỡng.</p>` : "") + `</div>`;
  },
  luong() {
    const tu = chu("tu"), o = { vung: +chu("vung"), pt: Math.round(so("pt")), luongBH: chu("dong") === "khac" ? so("luongBH") : null }, x = tu === "net" ? tuNet(so("luong"), o) : tuGross(so("luong"), o), lon = tu === "net" ? x.gross : x.net;
    f.querySelector("[data-bh]").hidden = chu("dong") !== "khac";
    return `<div class="to"><span>${tu === "net" ? "Lương gross cần thoả thuận" : "Tiền bạn cầm về mỗi tháng"}</span><strong>${d(lon)}</strong><p>${x.gross ? `Cứ 100 đồng gross thì về tay ${Math.round(x.net / x.gross * 100)} đồng.` : "Bạn nhập lương ở ô bên cạnh."}</p></div><div class="chi"><h3>Trừ những gì?</h3><dl>`
      + dong("Lương gross", d(x.gross)) + dong("Bảo hiểm xã hội 8%", "-" + d(x.xh)) + dong("Bảo hiểm y tế 1,5%", "-" + d(x.yt)) + dong("Bảo hiểm thất nghiệp 1%", "-" + d(x.tn)) + dong("Thuế thu nhập cá nhân", "-" + d(x.thue)) + dong("Lương net", d(x.net), 1) + `</dl><h3>Thuế tính ra sao?</h3><dl>`
      + dong("Lương sau khi trừ bảo hiểm", d(x.truoc)) + dong("Phần được miễn cho bạn và người phụ thuộc", d(x.giam)) + dong("Phần phải tính thuế", d(x.chiu), 1) + x.bac.map(b => dong(`Bậc ${pt(b[0] * 100)}`, d(b[1]))).join("") + `</dl>` + (x.chiu ? "" : `<p class="bao tot">Lương này chưa phải đóng thuế thu nhập cá nhân.</p>`)
      + `<h3>Công ty trả cho bạn bao nhiêu?</h3><dl>` + dong("Bảo hiểm công ty đóng thêm", d(x.ctyBH)) + dong("Kinh phí công đoàn 2%", d(x.ctyCD)) + dong("Tổng chi của công ty", d(x.cty), 1) + `</dl>`
      + (x.net > 0 ? `<p class="bao">Lương này thì bao lâu mua được nhà? <a href="khi-nao-mua-duoc-nha" data-thu="${Math.round(x.net)}">Tính thử luôn</a></p>` : "") + `</div>`;
  },
  nha() {
    const o = { thu: so("thu"), chi: so("chi"), co: so("co"), gia: so("gia"), vayToi: kep(so("vayToi"), 0, 100), nam: kep(Math.round(so("nam")), 1, 40), r1: so("r1"), n1: Math.round(so("n1")), r2: so("r2"), kieu: chu("kieu"), ganh: kep(so("ganh"), 1, 100), gui: so("gui"), tangLuong: so("tangLuong"), tangNha: so("tangNha"), them: so("them"), phong: so("phong") };
    if (!o.gia || !o.thu) return `<div class="to"><span>Khi nào mua được nhà</span><strong>Chưa tính được</strong><p>Bạn nhập thu nhập và giá nhà giúp mình.</p></div>`;
    const k = muaNha(o), vs = giaVuaSuc(o), thu = (t, p) => { const z = muaNha({ ...o, ...p }); if (!z.ok || (k.ok && z.m >= k.m)) return ""; return dong(t, k.ok ? "sớm hơn " + thoi(k.m - z.m) : "mất " + (z.m ? thoi(z.m) : "0 tháng, mua được luôn")); };
    const goi = thu("Mỗi tháng để dành thêm 3 triệu", { chi: Math.max(0, o.chi - 3e6) }) + thu("Thu nhập thêm 5 triệu mỗi tháng", { thu: o.thu + 5e6 }) + thu("Chọn nhà rẻ hơn 20%", { gia: o.gia * .8 });
    let h;
    if (k.ok) {
      const V = vay(k.P, o.nam * 12, o.r1, o.n1, o.r2, o.kieu), ng = new Date(); ng.setDate(1); ng.setMonth(ng.getMonth() + k.m);
      h = `<div class="to"><span>${k.m ? "Bạn mua được căn này sau" : "Theo các số bạn nhập"}</span><strong>${k.m ? thoi(k.m) : "Mua được bây giờ"}</strong><p>${k.m ? `Khoảng tháng ${ng.getMonth() + 1}/${ng.getFullYear()}, nếu mọi thứ đi đúng như bạn nhập.` : "Tiền để dành và thu nhập của bạn đủ cho căn này."}</p></div><div class="chi"><h3>Lúc mua sẽ như thế nào?</h3><dl>`
        + dong("Giá nhà lúc đó", gon(k.gia)) + dong("Tiền bạn đã có", gon(k.S)) + dong("Cần vay", k.P ? gon(k.P) : "Không cần") + (k.P ? dong(o.kieu === "deu" ? "Mỗi tháng lúc ưu đãi" : "Trả tháng đầu tiên", d(V.dau)) + dong(o.kieu === "deu" ? "Mỗi tháng khi hết ưu đãi" : "Trả tháng đầu sau ưu đãi", d(V.sau), 1) + dong("Tháng nặng nhất chiếm", pt(V.cao / k.thu * 100) + " thu nhập") + dong(`Tổng tiền lãi ${o.nam} năm`, gon(V.lai)) : "") + `</dl>`
        + (k.P && V.cao > k.thu - k.chi ? `<p class="bao xau">Tháng nặng nhất phải trả nhiều hơn số bạn đang để dành được. Sau khi có nhà, bạn phải bớt chi, chẳng hạn không còn tiền thuê nhà, thì mới đủ.</p>` : "");
    } else {
      const x = k.cuoi, am = o.thu <= o.chi;
      h = `<div class="to"><span>Theo các số bạn nhập</span><strong>Chưa mua được căn này</strong><p>Mình tính tới 40 năm mà vẫn chưa đủ.</p></div><div class="chi"><p class="bao xau">${am ? "Mỗi tháng bạn tiêu hết hoặc quá số kiếm được, nên chưa dư ra đồng nào để dành mua nhà." : !x.duTien ? "Giá nhà tăng nhanh hơn số tiền bạn để dành được, nên khoản trả trước cứ thiếu hoài." : "Trả trước thì đủ, nhưng tiền trả ngân hàng mỗi tháng vượt mức bạn chịu được so với thu nhập."}</p>`;
    }
    return h + (goi ? `<h3>Muốn sớm hơn thì sao?</h3><dl>${goi}</dl>` : "") + `<h3>Còn nếu mua ngay bây giờ?</h3><dl>` + dong("Giá nhà vừa sức bạn lúc này", vs > 1e6 && o.thu > o.chi ? "khoảng " + gon(Math.floor(vs / 1e7) * 1e7) : "chưa có", 1) + `</dl></div>`;
  }
};
const loai = f.dataset.loai, tinh = () => { ra.innerHTML = TRANG[loai](); f.querySelectorAll("[data-doc]").forEach(e => { const v = so(e.dataset.doc); e.textContent = v >= 1e6 ? "Tức là " + gon(v) : ""; }); };
const dinh = e => { const v = e.value.replace(/\D/g, "").slice(0, 13); const cuoi = e.value.length - e.selectionEnd; e.value = v ? (+v).toLocaleString("vi-VN") : ""; if (document.activeElement === e) { const p = Math.max(0, e.value.length - cuoi); e.setSelectionRange(p, p); } };
const capTB = () => { if (loai === "xe") f.elements.tb.value = chu("may") === "dien" ? "0" : String(LUAT.noi[chu("noi")][0]); };
/* lương chuyển sang trang mua nhà qua bộ nhớ của trình duyệt, không để lên địa chỉ trang */
ra.addEventListener("click", e => { const a = e.target.closest("a[data-thu]"); if (a) try { sessionStorage.setItem("vv-thu", a.dataset.thu); } catch {} });
if (loai === "nha") { let t = ""; try { t = sessionStorage.getItem("vv-thu"); sessionStorage.removeItem("vv-thu"); } catch {} if (/^\d{6,11}$/.test(t || "")) { f.elements.thu.value = t; f.elements.chi.value = Math.round(+t * .6 / 1e5) * 1e5; } }
f.querySelectorAll("[data-tien]").forEach(dinh);
f.addEventListener("input", e => { if (e.target.dataset.tien != null) dinh(e.target); if (["noi", "may"].includes(e.target.name)) capTB(); tinh(); });
f.addEventListener("submit", e => e.preventDefault());
capTB(); tinh();
})(typeof window !== "undefined" ? window : globalThis);
