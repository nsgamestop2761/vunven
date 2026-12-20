const HTML = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vun Vén Hoàn Tiền: hoàn 45% hoa hồng sàn</title>
<meta name="description" content="Dán link Shopee, Lazada, TikTok Shop hoặc Tiki, mua như thường, nhận lại 45% hoa hồng sàn trả cho Vun Vén. Không tăng giá sản phẩm.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;font-family:"Be Vietnam Pro",system-ui,sans-serif;background:#FFF8D6;color:#2B2200;font-size:13px;line-height:1.5}
.wrap{max-width:480px;margin:0 auto;padding:0 16px 36px}
header{display:flex;align-items:center;justify-content:space-between;padding:16px 2px 14px}
.logo{font-weight:900;font-size:20px;letter-spacing:-.02em;color:#8A5A00}
.logo span{color:#e8a10c}
.badge{font-size:11px;font-weight:700;color:#8A5A00;background:#FFE7EE;border:1px solid #F3EAC2;padding:5px 10px;border-radius:999px}
.hero{background:#FFE45C;color:#2B2200;border-radius:20px;padding:24px 20px 22px;box-shadow:0 6px 18px rgba(180,140,0,.14)}
.hero h1{margin:0;font-size:21px;font-weight:700;line-height:1.35}
.rate{font-size:56px;font-weight:800;line-height:1.05;margin:8px 0 2px;color:#2B2200;letter-spacing:-.02em}
.hero p{margin:6px 0 0;font-size:16px;color:#2B2200}
.hero p b{color:#2B2200}
.box{background:#fff;border-radius:18px;padding:16px;margin-top:-14px;margin-left:8px;margin-right:8px;box-shadow:0 6px 18px rgba(180,140,0,.14);position:relative}
label{font-size:12.5px;font-weight:700;color:#6B5E20}
input{width:100%;margin:8px 0 10px;padding:13px 12px;border:1.5px solid #F3EAC2;border-radius:12px;font-size:14px;font-family:inherit;color:#2B2200;background:#FFFCEB}
input:focus{outline:none;border-color:#2B2200;background:#fff}
button{width:100%;padding:14px;border:0;border-radius:18px;background:#2B2200;color:#FFE45C;font-weight:800;font-size:15px;font-family:inherit;cursor:pointer}
button:active{transform:scale(.98)}
button:disabled{opacity:.55;cursor:wait}
.msg{margin-top:10px;font-size:13px;display:none}
.msg.err{display:block;color:#b42318}
.msg.ok{display:block;color:#8A5A00;font-weight:600}
.result{display:none;margin-top:12px;background:#DDF5E8;border:1px solid #F3EAC2;border-radius:12px;padding:12px;word-break:break-all;font-size:13px}
.result a{color:#8A5A00;font-weight:700}
.copy{margin-top:10px;background:#FFC400;color:#2B2200}
.trust{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:18px 0 4px}
.trust div{background:#fff;border:1px solid #F3EAC2;border-radius:14px;padding:11px 8px;text-align:center;font-size:11.5px;font-weight:600;color:#6B5E20;line-height:1.4}
.trust b{display:block;font-size:17px;margin-bottom:3px}
h2{font-size:16px;font-weight:800;margin:24px 2px 10px}
.steps{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.step{background:#fff;border:1px solid #F3EAC2;border-radius:14px;padding:13px 9px;text-align:center}
.step i{display:inline-flex;width:40px;height:40px;border-radius:14px;background:#FFE45C;color:#2B2200;font-style:normal;font-weight:800;align-items:center;justify-content:center;font-size:13px}
.step b{display:block;margin:8px 0 3px;font-size:13px}
.step span{font-size:11.5px;color:#6B5E20;line-height:1.45;display:block}
.cond{background:#fff;border:1px solid #F3EAC2;border-radius:14px;padding:6px 16px}
.cond li{margin:10px 0;font-size:13px;color:#2B2200}
.cond ul{margin:0;padding-left:18px}
details{background:#fff;border:1px solid #F3EAC2;border-radius:14px;padding:13px 16px;margin-top:8px}
summary{font-weight:700;cursor:pointer;font-size:13.5px}
details p{color:#6B5E20;font-size:13px;margin:8px 0 0}
footer{margin-top:26px;text-align:center;font-size:12.5px;color:#6B5E20;line-height:1.8}
footer a{color:#8A5A00;font-weight:700;text-decoration:none}
.deals{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.deal{background:#fff;border:1px solid #F3EAC2;border-radius:14px;overflow:hidden}
.deal img{width:100%;height:92px;object-fit:cover;display:block;background:#FFF1B8}
.deal-body{padding:10px}
.deal-body b{display:block;font-size:13.5px;color:#8A5A00;line-height:1.35}
.deal-body span{display:block;font-size:12px;font-weight:600;margin-top:3px;line-height:1.4}
.deal-body small{display:block;font-size:11px;color:#6B5E20;margin:3px 0 9px;line-height:1.4}
.deal-btn{padding:9px 6px;font-size:12px;border-radius:9px;background:#FFC400;color:#2B2200}
.note{font-size:14px;color:#6B5E20;margin-top:14px;text-align:center}
.plats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}.plat{text-align:center;font-weight:800;font-size:13px;padding:11px 6px;border-radius:12px;border:1px solid #F3EAC2;background:#FFFCEB}.plat.shopee{color:#D84315}.plat.lazada{color:#1A237E}.plat.tiktok{color:#111}.plat.tiki{color:#0D47A1}
</style></head><body><main class="wrap">
<header><div class="logo">Vun <span>Vén</span></div><div class="badge">4 sàn: Shopee · Lazada · TikTok · Tiki</div></header>
<section class="hero">
<h1>Mua như thường,<br>nhận lại tiền hoàn</h1>
<div class="rate">Hoàn 45%</div>
<p><b>45% hoa hồng sàn trả cho Vun Vén</b>, không phải 45% giá đơn hàng. Giá bạn trả không đổi.</p>
</section>
<section class="box">
<label for="link">Dán link sản phẩm</label>
<input id="link" inputmode="url" autocomplete="off" placeholder="Link Shopee, Lazada, TikTok Shop hoặc Tiki...">
<p style="margin:0 0 10px;font-size:12px;color:#6B5E20">Hỗ trợ dán link từ Shopee, Lazada, TikTok Shop, Tiki. Nhận link sản phẩm và link chia sẻ.</p>
<div class="plats"><span class="plat shopee">Shopee</span><span class="plat lazada">Lazada</span><span class="plat tiktok">TikTok Shop</span><span class="plat tiki">Tiki</span></div>
<button id="go">Tạo link hoàn tiền</button>
<div class="msg" id="msg" role="status"></div>
<div class="result" id="result"><a id="out" target="_blank" rel="noopener sponsored"></a>
<button class="copy" id="copy">Sao chép link</button></div>
</section>
<section class="trust">
<div><b>₫0</b>Không tăng giá<br>sản phẩm</div>
<div><b>✓</b>Ghi nhận<br>tự động</div>
<div><b>#</b>Mã riêng để<br>đối soát đơn</div>
</section>
<h2>Deal Shopee đang có</h2>
<p style="margin:0 2px 10px;font-size:12.5px;color:#6B5E20">Mua qua nút dưới để dùng ưu đãi và ghi nhận hoàn tiền.</p>
<section class="deals">
<div class="deal"><img src="https://cf.shopee.vn/file/eff13e9c9993ae3aa444596f1bd76e40" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10.000đ</b><span>Maboo1212 · Siêu thị mẹ bé</span><small>Đơn từ 179.000đ · tới 31/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1563470374014976&amp;signature=70c895414bebbbc6570776f7be6f03d2641c07837d5501bfbde2c89f22080e26&amp;voucherCode=12CCG867&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-81ztc-mq8kt6pjvh8i24" alt="" loading="lazy"><div class="deal-body"><b>Giảm 80.000đ</b><span>PRAPACK VietNam</span><small>Đơn từ 359.000đ · tới 28/02/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1565024120770560&amp;signature=389587c9b4377b2a7667f9a46bec41a958c139aa0b7102ea9a5c6cc8cfb42430&amp;voucherCode=PRAP92033&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-7r98o-lyn6adszniodb2" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10%, tối đa 15.000đ</b><span>ArsCris · ArsCstore</span><small>Đơn từ 100.000đ · tới 31/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1565873609936896&amp;signature=3f3d94c0c22e3ae405f8dda75c4e2a812a43c833c149b478889a82531f00afde&amp;voucherCode=12CHA253&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/6507003cfc0824471d8319c6586e120f" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10%, tối đa 10.000đ</b><span>Shop Liên Tít · Home Decor</span><small>Đơn từ 0đ · tới 01/02/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1547635821154304&amp;signature=5f1ede8b6c00d19980c67cc84ec5e73d4a2641562baa9ac5614673a6343b9574&amp;voucherCode=LIENGSO10&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-7ra0g-ma99v5ljx4aa81" alt="" loading="lazy"><div class="deal-body"><b>Giảm 700.000đ</b><span>Điện Thoại Giá Kho Store</span><small>Đơn từ 9.000.000đ · tới 21/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1570830481526784&amp;signature=50ca2a6e6d336832bb1e87eebac89c5bd7fd395cb4f22372c3a5437b34add0f7&amp;voucherCode=DIENS10&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-7ra0g-ma99v5ljx4aa81" alt="" loading="lazy"><div class="deal-body"><b>Giảm 15%, tối đa 20.000đ</b><span>Điện Thoại Giá Kho Store</span><small>Đơn từ 100.000đ · tới 12/03/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1570735933657088&amp;signature=41b8027eb20e1a35e06b523ff7e9b2ad0a5591056c9c436521b91e829525944f&amp;voucherCode=DIENDTG&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
</section>
<h2>Cách hoạt động</h2>
<section class="steps">
<div class="step"><i>1</i><b>Dán link</b><span>Link sản phẩm bạn muốn mua</span></div>
<div class="step"><i>2</i><b>Mua qua link</b><span>Bấm link hoàn tiền rồi đặt hàng như thường</span></div>
<div class="step"><i>3</i><b>Nhận tiền</b><span>Sàn duyệt hoa hồng, Vun Vén chuyển khoản cho bạn</span></div>
</section>
<section class="hero" style="margin-top:22px;text-align:center;padding:20px">
<div style="font-weight:800;font-size:17px">Mua gì cũng dán link trước</div>
<p style="margin:6px 0 14px">Miễn phí. Không tăng giá. Hoàn 45% hoa hồng sàn.</p>
<button style="background:#2B2200;color:#FFE45C" onclick="window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>document.getElementById('link').focus(),450)">Tạo link hoàn tiền</button>
</section>
<p class="note"><a href="/chinh-sach" style="color:#8A5A00;font-weight:700">Chính sách hoàn tiền</a></p>
<footer>
<b>Vun Vén</b> · <a href="https://vunven.com">vunven.com</a><br>
Liên hệ: <a href="https://www.threads.net/@vunven.deal" target="_blank" rel="noopener">@vunven.deal</a>
</footer>
</main>
<script>
const $ = id => document.getElementById(id);
function refCode(){
  let r = localStorage.getItem("ht_ref");
  if(!r){ r = Math.random().toString(36).slice(2,10); localStorage.setItem("ht_ref", r); }
  return r;
}
$("go").addEventListener("click", async () => {
  const msg = $("msg"), btn = $("go");
  msg.className = "msg"; $("result").style.display = "none";
  let u;
  try{ u = new URL($("link").value.trim()); }catch(e){ u = null; }
  if(!u || !/(^|\.)(shopee\.vn|shp\.ee|shope\.ee|lazada\.vn|lzd\.co|tiki\.vn|tiktok\.com)$/i.test(u.hostname)){
    msg.className = "msg err";
    msg.textContent = "Link chưa đúng sàn. Dán link Shopee, Lazada, TikTok Shop hoặc Tiki nhé.";
    return;
  }
  btn.disabled = true; btn.textContent = "Đang tạo link...";
  const t0 = performance.now();
  try{
    const r = await fetch("/api/link", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({url:u.href, ref:refCode()})});
    const data = await r.json();
    if(!r.ok || !data.link) throw new Error("bad");
    const secs = ((performance.now()-t0)/1000).toFixed(1);
    $("out").href = data.link; $("out").textContent = data.link;
    $("result").style.display = "block";
    msg.className = "msg ok";
    msg.textContent = "Xong trong " + secs + " giây. Bấm link rồi mua như thường nhé.";
  }catch(e){
    msg.className = "msg err";
    msg.textContent = "Chưa tạo được link, thử lại sau ít phút nhé.";
  }finally{ btn.disabled = false; btn.textContent = "Tạo link hoàn tiền"; }
});
document.querySelectorAll(".deal-btn").forEach(btn => btn.addEventListener("click", async () => {
  btn.disabled = true; btn.textContent = "Đang tạo link...";
  try{
    const r = await fetch("/api/link", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({url:btn.dataset.url, ref:refCode()})});
    const data = await r.json();
    if(!r.ok || !data.link) throw new Error("bad");
    window.open(data.link, "_blank", "noopener");
    btn.textContent = "Đã mở link";
  }catch(e){ btn.textContent = "Thử lại sau ít phút"; }
  finally{ btn.disabled = false; }
}));
$("copy").addEventListener("click", async () => {
  try{ await navigator.clipboard.writeText($("out").href); $("copy").textContent = "Đã sao chép"; }
  catch(e){ $("copy").textContent = "Giữ link để sao chép"; }
});
</script></body></html>`;
const POLICY = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chính sách hoàn tiền · Vun Vén</title><style>body{margin:0;font-family:system-ui,sans-serif;background:#FFF8D6;color:#2B2200;font-size:13px;line-height:1.6}.wrap{max-width:480px;margin:0 auto;padding:20px 16px 36px}h1{font-size:18px}h2{font-size:14px;margin:20px 0 6px}.card{background:#fff;border:1px solid #F3EAC2;border-radius:14px;padding:14px 16px;margin-top:10px}a{color:#8A5A00;font-weight:700}</style></head><body><main class="wrap"><a href="/">← Hoàn tiền</a><h1>Chính sách hoàn tiền</h1><div class="card"><b>Hoàn 45% hoa hồng sàn trả cho Vun Vén</b>, không phải 45% giá đơn hàng. Giá bạn trả không đổi. Ví dụ sàn trả 20.000đ thì bạn nhận 9.000đ.</div><h2>Điều kiện ghi nhận</h2><div class="card"><ul><li>Mua ngay trong phiên bấm link hoàn tiền, không bấm link quảng cáo khác sau đó.</li><li>Đơn giao thành công, không huỷ, không hoàn hàng.</li><li>Ngành hàng có hoa hồng. Hoa hồng 0% thì tiền hoàn là 0đ.</li><li>Tiền hoàn chỉ tính sau khi sàn xác nhận và duyệt hoa hồng cho Vun Vén.</li></ul></div><h2>Khi nào nhận tiền</h2><div class="card">Sau khi đơn qua thời gian đổi trả và sàn duyệt hoa hồng. Vun Vén đối soát theo mã riêng trong link rồi chuyển khoản ngân hàng Việt Nam. Đang thử nghiệm nên chưa có ví và rút tiền tự động.</div><h2>Số tiền hoàn</h2><div class="card">Phụ thuộc hoa hồng sàn duyệt cho từng đơn, Vun Vén không báo số dự kiến. Công thức: bạn nhận 45% hoa hồng sàn trả.</div><h2>Link dán được</h2><div class="card">Link sản phẩm Shopee, Lazada, TikTok Shop, Tiki, hoặc link rút gọn khi bấm Chia sẻ. Link trang chủ, link shop, link danh mục có thể không ghi nhận được.</div><div class="card">Link tạo ra là link tiếp thị liên kết của Vun Vén. Bạn không trả thêm đồng nào.</div></main></body></html>`;
const PUB = "5603233075399169102";
const CAMPS = [
  {name:"shopee", camp:"4751584435713464237", re:/(^|\.)(shopee\.vn|shp\.ee|shope\.ee)$/i},
  {name:"lazada", camp:"5087153089503673507", re:/(^|\.)(lazada\.vn|lzd\.co)$/i},
  {name:"tiktok", camp:"6648523843406889655", re:/(^|\.)tiktok\.com$/i},
  {name:"tiki", camp:"4348614231480407268", re:/(^|\.)tiki\.vn$/i}
];
export default { async fetch(req){
  const u = new URL(req.url);
  if(u.pathname === "/api/link" && req.method === "POST"){
    let b; try{ b = await req.json(); }catch(e){ return Response.json({error:"bad"},{status:400}); }
    let t; try{ t = new URL(b.url); }catch(e){ return Response.json({error:"bad_url"},{status:400}); }
    const plat = CAMPS.find(c => c.re.test(t.hostname));
    if(!plat) return Response.json({error:"unsupported_platform"},{status:400});
    if(plat.name === "lazada" && !t.searchParams.has("referer")) t.searchParams.set("referer","at-kol");
    const ref = String(b.ref||"guest").replace(/[^a-z0-9]/gi,"").slice(0,16) || "guest";
    const link = "https://go.isclix.com/deep_link/" + PUB + "/" + plat.camp + "?url=" + encodeURIComponent(t.href) + "&sub1=hoantien_" + plat.name + "_" + ref + "&utm_source=hoantien&utm_medium=cashback";
    return Response.json({link, platform:plat.name});
  }
  if(u.pathname==="/chinh-sach") return new Response(POLICY,{headers:{"content-type":"text/html;charset=utf-8","cache-control":"public,max-age=60"}});
  return new Response(HTML,{headers:{"content-type":"text/html;charset=utf-8","cache-control":"public,max-age=60"}});
}};
