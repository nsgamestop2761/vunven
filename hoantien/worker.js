const HTML = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vun Vén Hoàn Tiền: hoàn 45% hoa hồng sàn</title>
<meta name="description" content="Dán link Shopee, Lazada, TikTok Shop hoặc Tiki, mua như thường, nhận lại 45% hoa hồng sàn trả cho Vun Vén.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html{scroll-behavior:smooth}
body{margin:0;font-family:"Be Vietnam Pro",system-ui,sans-serif;background:#FFF9E3;color:#241B00;font-size:13px;line-height:1.45}
.wrap{max-width:480px;margin:0 auto;padding:0 14px 92px}
header{display:flex;align-items:center;justify-content:space-between;padding:14px 2px 10px;position:sticky;top:0;background:#FFF9E3;z-index:5}
.logo{font-weight:900;font-size:19px}.logo span{color:#D98E00}
.wallet-pill{background:#241B00;color:#FFC51A;border-radius:999px;padding:7px 11px;font-size:11px;font-weight:800}
.hero{background:#FFC51A;border-radius:22px;padding:20px 18px 18px}
.hero small{font-weight:800;font-size:11px;letter-spacing:.04em;text-transform:uppercase}
.hero h1{margin:4px 0 2px;font-size:26px;line-height:1.15;font-weight:900}
.hero p{margin:6px 0 0;font-size:12.5px;font-weight:600}
.box{background:#fff;border-radius:20px;padding:14px;margin-top:12px;box-shadow:0 8px 24px rgba(150,105,0,.12)}
label{font-size:12px;font-weight:800}
.paste{display:flex;gap:8px;margin-top:8px}
input{flex:1;min-width:0;padding:12px;border:1.5px solid #F0D98A;border-radius:13px;font-size:13px;font-family:inherit;background:#FFFDF4}
input:focus{outline:none;border-color:#241B00;background:#fff}
button{border:0;border-radius:13px;background:#241B00;color:#FFC51A;font-weight:800;font-size:13px;font-family:inherit;cursor:pointer;padding:12px 14px}
button:active{transform:scale(.98)}button:disabled{opacity:.55}
.detect{font-size:11px;color:#7A6414;margin-top:7px;min-height:16px;font-weight:600}
.msg{margin-top:8px;font-size:12px;display:none}.msg.err{display:block;color:#B42318}.msg.ok{display:block;color:#7A5200;font-weight:700}
.result{display:none;margin-top:10px;background:#FFF3BF;border-radius:13px;padding:11px;word-break:break-all;font-size:12px}
.result a{color:#7A5200;font-weight:700}.copy{width:100%;margin-top:9px;background:#FFC51A;color:#241B00}
h2{font-size:15px;font-weight:900;margin:22px 2px 9px}.sub{font-size:11.5px;color:#7A6414;margin:-4px 2px 9px}
.brands{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.brand{background:#fff;border:1px solid #F3E3A6;border-radius:16px;padding:11px 4px 9px;text-align:center;font-size:11px;font-weight:800}
.brand img{width:34px;height:34px;object-fit:contain;display:block;margin:0 auto 6px;border-radius:9px}
.brand small{display:block;color:#7A6414;font-size:10px;font-weight:700;margin-top:2px}
.chips{display:flex;gap:7px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
.chip{flex:0 0 auto;background:#fff;border:1px solid #F0D98A;color:#241B00;padding:8px 12px;border-radius:999px;font-size:12px}
.chip.on{background:#FFC51A;border-color:#FFC51A}
.deals{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.deal{background:#fff;border:1px solid #F3E3A6;border-radius:16px;overflow:hidden}
.deal img{width:100%;height:96px;object-fit:cover;display:block;background:#FFF1B8}
.deal-body{padding:10px}.deal-body b{display:block;font-size:13px;color:#9A6400;line-height:1.3}
.deal-body span{display:block;font-size:11.5px;font-weight:700;margin-top:3px;line-height:1.35}
.deal-body small{display:block;font-size:10.5px;color:#7A6414;margin:3px 0 9px;line-height:1.35}
.deal-btn{width:100%;padding:9px 6px;font-size:11.5px;background:#FFC51A;color:#241B00}
.card{background:#fff;border:1px solid #F3E3A6;border-radius:16px;padding:13px 14px}
.empty{font-size:12px;color:#7A6414}
.hist{padding:10px 0;border-bottom:1px solid #F7EBC0}.hist:last-child{border:0;padding-bottom:0}.hist:first-child{padding-top:0}
.hist b{font-size:12px}.hist a{display:block;color:#7A5200;font-size:11px;word-break:break-all;margin-top:2px}.hist small{color:#7A6414;font-size:10.5px}
.status{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;text-align:center}
.status div{background:#FFF9E3;border-radius:12px;padding:10px 2px;font-size:10.5px;font-weight:700;color:#7A6414}
.status b{display:block;font-size:16px;color:#241B00}
.wallet{display:flex;justify-content:space-between;align-items:center;gap:10px}
.wallet b{font-size:18px}.wallet small{display:block;color:#7A6414;font-size:11px;margin-top:2px}
.withdraw{background:#FFC51A;color:#241B00;white-space:nowrap}
.steps{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.step{background:#fff;border:1px solid #F3E3A6;border-radius:16px;padding:12px 8px;text-align:center}
.step i{display:inline-flex;width:30px;height:30px;border-radius:10px;background:#FFC51A;font-style:normal;font-weight:900;align-items:center;justify-content:center}
.step b{display:block;margin:7px 0 2px;font-size:12px}.step span{font-size:10.5px;color:#7A6414;display:block;line-height:1.4}
footer{margin-top:24px;text-align:center;font-size:11px;color:#7A6414;line-height:1.8}
footer a{color:#9A6400;font-weight:800;text-decoration:none}
nav{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:min(480px,100%);background:#fff;border-top:1px solid #F3E3A6;display:grid;grid-template-columns:repeat(4,1fr);padding:8px 6px calc(8px + env(safe-area-inset-bottom));z-index:10}
nav a{text-align:center;text-decoration:none;color:#7A6414;font-size:10.5px;font-weight:800}nav a b{display:block;font-size:16px;line-height:1.2;color:#241B00}
.sheet{display:none;position:fixed;inset:0;background:rgba(36,27,0,.45);z-index:20;align-items:flex-end;justify-content:center}
.sheet.open{display:flex}.sheet-box{background:#fff;width:min(480px,100%);border-radius:22px 22px 0 0;padding:18px 16px 26px}
.sheet-box h3{margin:0 0 6px;font-size:16px}.sheet-box p{font-size:12.5px;color:#7A6414;margin:0 0 14px}.sheet-box button{width:100%}
</style></head><body><main class="wrap" id="top">
<header><div class="logo">Vun <span>Vén</span></div><div class="wallet-pill">Ví: chờ đối soát</div></header>
<section class="hero"><small>Hoàn tiền mua sắm</small><h1>Hoàn 45%<br>hoa hồng sàn</h1><p>Không phải 45% giá đơn. Giá mua không đổi.</p></section>
<section class="box" id="tao-link"><label for="link">Dán link sản phẩm</label>
<div class="paste"><input id="link" inputmode="url" autocomplete="off" placeholder="Shopee, Lazada, TikTok, Tiki..."><button id="go">Tạo link</button></div>
<div class="detect" id="detect">Nhận link sản phẩm và link chia sẻ.</div>
<div class="msg" id="msg" role="status"></div>
<div class="result" id="result"><a id="out" target="_blank" rel="noopener sponsored"></a><button class="copy" id="copy">Sao chép link</button></div></section>

<h2>Sàn hoàn tiền</h2>
<section class="brands">
<div class="brand"><img src="https://www.google.com/s2/favicons?domain=shopee.vn&sz=128" alt="">Shopee<small>Hoàn 45% hoa hồng</small></div>
<div class="brand"><img src="https://www.google.com/s2/favicons?domain=lazada.vn&sz=128" alt="">Lazada<small>Hoàn 45% hoa hồng</small></div>
<div class="brand"><img src="https://www.google.com/s2/favicons?domain=tiktok.com&sz=128" alt="">TikTok Shop<small>Hoàn 45% hoa hồng</small></div>
<div class="brand"><img src="https://www.google.com/s2/favicons?domain=tiki.vn&sz=128" alt="">Tiki<small>Hoàn 45% hoa hồng</small></div>
</section>

<h2>Danh mục</h2>
<div class="chips" id="chips"><button class="chip on">Tất cả</button><button class="chip">Mẹ bé</button><button class="chip">Nhà cửa</button><button class="chip">Điện thoại</button><button class="chip">Siêu thị</button></div>

<h2 id="deal">Deal đang có</h2><p class="sub">Mua qua nút để ghi nhận hoàn tiền.</p>
<section class="deals">
<div class="deal"><img src="https://cf.shopee.vn/file/eff13e9c9993ae3aa444596f1bd76e40" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10.000đ</b><span>Maboo1212 · Siêu thị mẹ bé</span><small>Đơn từ 179.000đ · tới 31/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1563470374014976&amp;signature=70c895414bebbbc6570776f7be6f03d2641c07837d5501bfbde2c89f22080e26&amp;voucherCode=12CCG867&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-81ztc-mq8kt6pjvh8i24" alt="" loading="lazy"><div class="deal-body"><b>Giảm 80.000đ</b><span>PRAPACK VietNam</span><small>Đơn từ 359.000đ · tới 28/02/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1565024120770560&amp;signature=389587c9b4377b2a7667f9a46bec41a958c139aa0b7102ea9a5c6cc8cfb42430&amp;voucherCode=PRAP92033&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-7r98o-lyn6adszniodb2" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10%, tối đa 15.000đ</b><span>ArsCris · ArsCstore</span><small>Đơn từ 100.000đ · tới 31/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1565873609936896&amp;signature=3f3d94c0c22e3ae405f8dda75c4e2a812a43c833c149b478889a82531f00afde&amp;voucherCode=12CHA253&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/6507003cfc0824471d8319c6586e120f" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10%, tối đa 10.000đ</b><span>Shop Liên Tít · Home Decor</span><small>Đơn từ 0đ · tới 01/02/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1547635821154304&amp;signature=5f1ede8b6c00d19980c67cc84ec5e73d4a2641562baa9ac5614673a6343b9574&amp;voucherCode=LIENGSO10&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-7ra0g-ma99v5ljx4aa81" alt="" loading="lazy"><div class="deal-body"><b>Giảm 700.000đ</b><span>Điện Thoại Giá Kho Store</span><small>Đơn từ 9.000.000đ · tới 21/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1570830481526784&amp;signature=50ca2a6e6d336832bb1e87eebac89c5bd7fd395cb4f22372c3a5437b34add0f7&amp;voucherCode=DIENS10&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
<div class="deal"><img src="https://cf.shopee.vn/file/vn-11134216-7ra0g-ma99v5ljx4aa81" alt="" loading="lazy"><div class="deal-body"><b>Giảm 15%, tối đa 20.000đ</b><span>Điện Thoại Giá Kho Store</span><small>Đơn từ 100.000đ · tới 12/03/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1570735933657088&amp;signature=41b8027eb20e1a35e06b523ff7e9b2ad0a5591056c9c436521b91e829525944f&amp;voucherCode=DIENDTG&amp;ref=sansandeals">Mua qua link hoàn tiền</button></div></div>
</section>

<h2>Cách nhận hoàn</h2>
<section class="steps">
<div class="step"><i>1</i><b>Dán link</b><span>Link món muốn mua</span></div>
<div class="step"><i>2</i><b>Mua ngay</b><span>Qua link vừa tạo</span></div>
<div class="step"><i>3</i><b>Nhận tiền</b><span>Khi sàn duyệt hoa hồng</span></div>
</section>

<h2 id="lich-su">Link đã tạo</h2>
<section class="card" id="history"><div class="empty">Chưa có link nào trên máy này.</div></section>

<h2 id="trang-thai">Trạng thái hoàn</h2>
<section class="card"><div class="status">
<div><b>0</b>Đang chờ</div><div><b>0</b>Đã xác nhận</div><div><b>0</b>Đã trả</div><div><b>0</b>Không hợp lệ</div>
</div><p class="empty" style="margin:10px 0 0">Chưa có dữ liệu đối soát thật. Số sẽ cập nhật khi sàn duyệt hoa hồng.</p></section>

<h2 id="vi">Ví hoàn tiền</h2>
<section class="card wallet"><div><b>Chờ đối soát</b><small>Chưa hiển thị số dư khi chưa có dữ liệu thật.</small></div><button class="withdraw" id="withdraw">Rút tiền</button></section>

<footer><a href="/chinh-sach">Chính sách hoàn tiền</a> · <a href="https://vunven.com">vunven.com</a><br>Hoàn 45% hoa hồng sàn trả cho Vun Vén. Liên hệ <a href="https://www.threads.net/@vunven.deal" target="_blank" rel="noopener">@vunven.deal</a></footer>
</main>
<nav><a href="#top"><b>⌂</b>Trang chủ</a><a href="#deal"><b>%</b>Deal</a><a href="#lich-su"><b>↺</b>Lịch sử</a><a href="#vi"><b>₫</b>Ví</a></nav>
<div class="sheet" id="sheet"><div class="sheet-box"><h3>Rút tiền</h3><p>Ví tự động đang chờ dữ liệu đối soát thật. Khi sàn duyệt hoa hồng, Vun Vén sẽ đối soát theo mã riêng và chuyển khoản ngân hàng Việt Nam.</p><button id="closeSheet">Đã hiểu</button></div></div>
<script>
const $=id=>document.getElementById(id);
const PLATS=[["Shopee",/(^|\.)(shopee\.vn|shp\.ee|shope\.ee)$/i],["Lazada",/(^|\.)(lazada\.vn|lzd\.co)$/i],["TikTok Shop",/(^|\.)tiktok\.com$/i],["Tiki",/(^|\.)tiki\.vn$/i]];
function refCode(){let r=localStorage.getItem("ht_ref");if(!r){r=Math.random().toString(36).slice(2,10);localStorage.setItem("ht_ref",r)}return r}
function detect(){let u;try{u=new URL($("link").value.trim())}catch(e){$("detect").textContent="Nhận link sản phẩm và link chia sẻ.";return null}const p=PLATS.find(x=>x[1].test(u.hostname));$("detect").textContent=p?("Đã nhận diện: "+p[0]):"Link chưa đúng sàn.";return p?u:null}
$("link").addEventListener("input",detect);
function saveHist(platform,link){let h=[];try{h=JSON.parse(localStorage.getItem("ht_history")||"[]")}catch(e){}h.unshift({platform,link,time:Date.now()});localStorage.setItem("ht_history",JSON.stringify(h.slice(0,20)));renderHist()}
function renderHist(){let h=[];try{h=JSON.parse(localStorage.getItem("ht_history")||"[]")}catch(e){}if(!h.length)return;$("history").innerHTML=h.map(x=>'<div class="hist"><b>'+x.platform+'</b> <small>'+new Date(x.time).toLocaleString("vi-VN")+'</small><a href="'+x.link+'" target="_blank" rel="noopener sponsored">'+x.link+'</a></div>').join("")}
renderHist();
async function makeLink(url){const r=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url,ref:refCode()})});const d=await r.json();if(!r.ok||!d.link)throw new Error("bad");return d}
$("go").addEventListener("click",async()=>{const msg=$("msg"),btn=$("go");msg.className="msg";$("result").style.display="none";const u=detect();if(!u){msg.className="msg err";msg.textContent="Dán link Shopee, Lazada, TikTok Shop hoặc Tiki nhé.";return}btn.disabled=true;btn.textContent="Đang tạo...";try{const d=await makeLink(u.href);$("out").href=d.link;$("out").textContent=d.link;$("result").style.display="block";msg.className="msg ok";msg.textContent="Xong. Bấm link rồi mua như thường nhé.";saveHist(d.platform||"Hoàn tiền",d.link)}catch(e){msg.className="msg err";msg.textContent="Chưa tạo được link, thử lại sau ít phút nhé."}finally{btn.disabled=false;btn.textContent="Tạo link"}});
document.querySelectorAll(".deal-btn").forEach(btn=>btn.addEventListener("click",async()=>{btn.disabled=true;btn.textContent="Đang tạo link...";try{const d=await makeLink(btn.dataset.url);saveHist(d.platform||"Shopee",d.link);window.open(d.link,"_blank","noopener");btn.textContent="Đã mở link"}catch(e){btn.textContent="Thử lại sau ít phút"}finally{btn.disabled=false}}));
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("out").href);$("copy").textContent="Đã sao chép"}catch(e){$("copy").textContent="Giữ link để sao chép"}});
document.querySelectorAll(".chip").forEach(c=>c.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on")}));
$("withdraw").addEventListener("click",()=>$("sheet").classList.add("open"));
$("closeSheet").addEventListener("click",()=>$("sheet").classList.remove("open"));
$("sheet").addEventListener("click",e=>{if(e.target.id==="sheet")$("sheet").classList.remove("open")});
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
