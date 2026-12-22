const HTML = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vun Vén Hoàn Tiền: mua qua link, nhận lại tiền</title>
<meta name="description" content="Dán link Shopee, Lazada, TikTok Shop và 27 thương hiệu, mua như thường, nhận lại tới 20,8% giá trị đơn. Giá mua không đổi.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html{scroll-behavior:smooth}
body{margin:0;font-family:"Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",sans-serif;text-rendering:optimizeLegibility;-webkit-text-size-adjust:100%;background:#FFFCEB;color:#2B2200;font-size:13px;line-height:1.45}
.wrap{max-width:480px;margin:0 auto;padding:0 14px 92px}
header{display:flex;align-items:center;justify-content:space-between;padding:10px 2px 8px;position:sticky;top:0;background:#FFFCEB;z-index:5}
.logo{font-weight:900;font-size:17px}.logo span{color:#D98E00}
.wallet-pill{background:#fff;border:1px solid #F3EAC2;color:#2B2200;border-radius:999px;padding:6px 10px;font-size:11px;font-weight:800}
.hero{background:#FFE45C;border-radius:16px;padding:14px}
.hero small{font-weight:800;font-size:10.5px;letter-spacing:.04em;text-transform:uppercase}
.hero h1{margin:3px 0 2px;font-size:20px;line-height:1.35;letter-spacing:0;font-weight:900}
.hero p{margin:5px 0 0;font-size:12px;font-weight:600}
.box{background:#fff;border:1px solid #F3EAC2;border-radius:16px;padding:12px;margin-top:10px}
label{font-size:12px;font-weight:800}
.paste{display:flex;gap:8px;margin-top:8px}
input{flex:1;min-width:0;padding:11px 14px;border:1.5px solid #F3EAC2;border-radius:999px;font-size:13px;font-family:inherit;background:#FFFDF4}
input:focus{outline:none;border-color:#2B2200;background:#fff}
button{border:0;border-radius:999px;background:#2B2200;color:#FFE45C;font-weight:800;font-size:13px;font-family:inherit;cursor:pointer;padding:11px 16px;min-height:44px}
button:active{transform:scale(.98)}button:disabled{opacity:.55}
.detect{font-size:11px;color:#7A6414;margin-top:7px;min-height:16px;font-weight:600}
.msg{margin-top:8px;font-size:12px;display:none}.msg.err{display:block;color:#B42318}.msg.ok{display:block;color:#7A5200;font-weight:700}
.result{display:none;margin-top:10px;background:#FFF3BF;border-radius:13px;padding:11px;word-break:break-all;font-size:12px}
.result a{color:#7A5200;font-weight:700}.copy{width:100%;margin-top:9px;background:#FFE45C;color:#2B2200}
h2{font-size:15px;font-weight:800;line-height:1.35;letter-spacing:0;margin:18px 2px 8px}.sub{font-size:11.5px;color:#7A6414;margin:-4px 2px 9px}
.brands{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.brand{background:#fff;border:1px solid #F3EAC2;border-radius:12px;padding:10px 3px 8px;min-height:0;text-align:center;font-size:11px;font-weight:800;color:#2B2200;width:100%}
.brand img{width:32px;height:32px;object-fit:contain;display:block;margin:0 auto 6px;border-radius:9px}
.brand .ico{width:32px;height:32px;display:flex;align-items:center;justify-content:center;margin:0 auto 6px;border-radius:9px;background:#FFF1B8;font-size:17px}
.brand small{display:block;color:#8A5A00;font-size:10px;font-weight:700;margin-top:2px}
.chips{display:flex;gap:7px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
.chip{flex:0 0 auto;background:#fff;border:1px solid #F3EAC2;color:#2B2200;padding:7px 11px;border-radius:999px;font-size:12px;min-height:36px}
.chip.on{background:#FFE45C;border-color:#FFE45C}
.deals{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.deal{background:#fff;border:1px solid #F3EAC2;border-radius:12px;overflow:hidden}
.deal img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#FFF1B8}
.deal-body{padding:9px}.deal-body b{display:block;font-size:13px;color:#9A6400;line-height:1.3}
.deal-body span{display:block;font-size:11.5px;font-weight:700;margin-top:3px;line-height:1.35}
.deal-body small{display:block;font-size:10.5px;color:#7A6414;margin:3px 0 9px;line-height:1.35}
.deal-btn{width:100%;padding:8px 6px;font-size:12px;background:#FFE45C;color:#2B2200;min-height:38px}
.card{background:#fff;border:1px solid #F3EAC2;border-radius:12px;padding:12px}
.empty{font-size:12px;color:#7A6414}
.hist{padding:10px 0;border-bottom:1px solid #F7EBC0}.hist:last-child{border:0;padding-bottom:0}.hist:first-child{padding-top:0}
.hist b{font-size:12px}.hist a{display:block;color:#7A5200;font-size:11px;word-break:break-all;margin-top:2px}.hist small{color:#7A6414;font-size:10.5px}
.status{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;text-align:center}
.status div{background:#FFFCEB;border-radius:12px;padding:10px 2px;font-size:10.5px;font-weight:700;color:#7A6414}
.status b{display:block;font-size:16px;color:#2B2200}
.wallet{display:flex;justify-content:space-between;align-items:center;gap:10px}
.wallet b{font-size:18px}.wallet small{display:block;color:#7A6414;font-size:11px;margin-top:2px}
.withdraw{background:#FFE45C;color:#2B2200;white-space:nowrap}
.steps{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.step{background:#fff;border:1px solid #F3EAC2;border-radius:12px;padding:10px 6px;text-align:center}
.step i{display:inline-flex;width:26px;height:26px;border-radius:999px;background:#FFE45C;font-style:normal;font-weight:900;align-items:center;justify-content:center}
.step b{display:block;margin:7px 0 2px;font-size:12px}.step span{font-size:10.5px;color:#7A6414;display:block;line-height:1.4}
footer{margin-top:24px;text-align:center;font-size:11px;color:#7A6414;line-height:1.8}
footer a{color:#9A6400;font-weight:800;text-decoration:none}
nav{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:min(480px,100%);background:#fff;border-top:1px solid #F3EAC2;display:grid;grid-template-columns:repeat(4,1fr);padding:8px 6px calc(8px + env(safe-area-inset-bottom));z-index:10}
nav a{text-align:center;text-decoration:none;color:#7A6414;font-size:10.5px;font-weight:800}nav a b{display:block;font-size:16px;line-height:1.2;color:#2B2200}
.sheet{display:none;position:fixed;inset:0;background:rgba(36,27,0,.45);z-index:20;align-items:flex-end;justify-content:center}
.sheet.open{display:flex}.sheet-box{background:#fff;width:min(480px,100%);border-radius:16px 16px 0 0;padding:18px 16px 26px}
.deals .empty{grid-column:1/-1}
@media (min-width:900px){
.wrap{max-width:960px;padding:0 24px 96px}
.hero{padding:22px 26px}.hero h1{font-size:28px}.hero p{font-size:14px}
.box{padding:16px 18px}
.brands{grid-template-columns:repeat(6,1fr);gap:10px}
.deals{grid-template-columns:repeat(4,1fr);gap:12px}
nav{width:min(960px,100%);border-radius:16px 16px 0 0}
h2{font-size:17px;margin-top:24px}
}
.sheet-box h3{margin:0 0 6px;font-size:16px}.sheet-box p{font-size:12.5px;color:#7A6414;margin:0 0 14px}.sheet-box button{width:100%}
</style></head><body><main class="wrap" id="top">
<header><div class="logo">Vun <span>Vén</span></div><div class="wallet-pill" id="walletPill">Ví: 0đ</div></header>
<section class="hero"><small>Hoàn tiền · 27 thương hiệu</small><h1>Mua qua Vun Vén, nhận hoàn tiền.</h1><p>Hoàn tới 20,8% giá trị đơn. Giá mua không đổi.</p></section>
<section class="box" id="tao-link"><label for="link">Dán link sản phẩm</label>
<div class="paste"><input id="link" inputmode="url" autocomplete="off" placeholder="Dán link sản phẩm…"><button id="go">Tạo link</button></div>
<div class="detect" id="detect">Shopee, Lazada, TikTok Shop và các thương hiệu bên dưới.</div>
<div class="msg" id="msg" role="status"></div>
<div class="result" id="result"><a id="out" target="_blank" rel="noopener sponsored"></a><button class="copy" id="copy">Sao chép link</button></div></section>

<h2>Sàn nổi bật</h2>
<section class="brands">
<button class="brand brand-link" data-url="https://shopee.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=shopee.vn&sz=128" alt="">Shopee<small>Hoàn tới 10,8%</small></button>
<button class="brand brand-link" data-url="https://www.lazada.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=lazada.vn&sz=128" alt="">Lazada<small>Hoàn tới 11,9%</small></button>
<button class="brand brand-link" data-url="https://www.tiktok.com/shop"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=tiktok.com&sz=128" alt="">TikTok Shop<small>Hoàn tới 20,8%</small></button>
<button class="brand brand-link" data-url="https://tiki.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=tiki.vn&sz=128" alt="">Tiki<small>Hoàn tới 37.800đ/đơn</small></button>
</section>


<h2>Mua sắm · Mẹ bé · Nhà cửa</h2>
<section class="brands">
<button class="brand brand-link" data-url="https://vinamilk.com.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=vinamilk.com.vn&sz=128" alt="" loading="lazy">Vinamilk<small>Hoàn tới 2,2%</small></button>
<button class="brand brand-link" data-url="https://pharmacity.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=pharmacity.vn&sz=128" alt="" loading="lazy">Pharmacity<small>Hoàn tới 5%</small></button>
<button class="brand brand-link" data-url="https://kingfoodmart.com/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=kingfoodmart.com&sz=128" alt="" loading="lazy">Kingfoodmart<small>Hoàn tới 2,2%</small></button>
<button class="brand brand-link" data-url="https://kidsplaza.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=kidsplaza.vn&sz=128" alt="" loading="lazy">Kids Plaza<small>Hoàn tới 3,2%</small></button>
<button class="brand brand-link" data-url="https://concung.com/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=concung.com&sz=128" alt="" loading="lazy">Con Cưng<small>Hoàn tới 2,5%</small></button>
<button class="brand brand-link" data-url="https://mykingdom.com.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=mykingdom.com.vn&sz=128" alt="" loading="lazy">Mykingdom<small>Hoàn tới 2,2%</small></button>
<button class="brand brand-link" data-url="https://minhlong.com/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=minhlong.com&sz=128" alt="" loading="lazy">Minh Long<small>Hoàn tới 3,8%</small></button>
<button class="brand brand-link" data-url="https://nxbkimdong.com.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=nxbkimdong.com.vn&sz=128" alt="" loading="lazy">NXB Kim Đồng<small>Hoàn tới 1,9%</small></button>
<button class="brand brand-link" data-url="https://lug.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=lug.vn&sz=128" alt="" loading="lazy">Lug<small>Hoàn tới 4,7%</small></button>
<button class="brand brand-link" data-url="https://kcoffee.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=kcoffee.vn&sz=128" alt="" loading="lazy">K Coffee<small>Hoàn tới 6,3%</small></button>
<button class="brand brand-link" data-url="https://nfcshop.com.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=nfcshop.com.vn&sz=128" alt="" loading="lazy">Nature Foods<small>Hoàn tới 4,7%</small></button>
<button class="brand brand-link" data-url="https://www.adidas.com.vn/"><span class="ico" aria-hidden="true">👟</span>Adidas<small>Hoàn tới 1,9%</small></button>
</section>

<h2>Điện tử</h2>
<section class="brands">
<button class="brand brand-link" data-url="https://cellphones.com.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=cellphones.com.vn&sz=128" alt="" loading="lazy">CellphoneS<small>Hoàn tới 2,7%</small></button>
<button class="brand brand-link" data-url="https://dienthoaivui.com.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=dienthoaivui.com.vn&sz=128" alt="" loading="lazy">Điện Thoại Vui<small>Hoàn tới 0,7%</small></button>
<button class="brand brand-link" data-url="https://shop.fpt.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=shop.fpt.vn&sz=128" alt="" loading="lazy">FPT<small>Hoàn tới 157.500đ/đơn</small></button>
<button class="brand brand-link" data-url="https://ben.com.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=ben.com.vn&sz=128" alt="" loading="lazy">Bền Computer<small>Hoàn tới 7,9%</small></button>
<button class="brand brand-link" data-url="https://nexhubshop.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=nexhubshop.vn&sz=128" alt="" loading="lazy">Nexhub<small>Hoàn tới 3,8%</small></button>
</section>

<h2>Du lịch · Vé</h2>
<section class="brands">
<button class="brand brand-link" data-url="https://traveloka.com/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=traveloka.com&sz=128" alt="" loading="lazy">Traveloka<small>Hoàn tới 1,4%</small></button>
<button class="brand brand-link" data-url="https://vn.trip.com/"><span class="ico" aria-hidden="true">✈</span>Trip.com<small>Hoàn tới 2,5%</small></button>
<button class="brand brand-link" data-url="https://klook.com/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=klook.com&sz=128" alt="" loading="lazy">Klook<small>Hoàn tới 1,6%</small></button>
<button class="brand brand-link" data-url="https://vexere.com/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=vexere.com&sz=128" alt="" loading="lazy">Vexere<small>Hoàn tới 1,5%</small></button>
<button class="brand brand-link" data-url="https://gotadi.com/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=gotadi.com&sz=128" alt="" loading="lazy">Gotadi<small>Hoàn tới 1,6%</small></button>
<button class="brand brand-link" data-url="https://atadi.vn/"><img onerror="this.style.display='none'" src="https://www.google.com/s2/favicons?domain=atadi.vn&sz=128" alt="" loading="lazy">Atadi<small>Hoàn tới 2%</small></button>
</section>

<h2>Danh mục</h2>
<div class="chips" id="chips"><button class="chip on" data-cat="">Tất cả</button><button class="chip" data-cat="me-be">Mẹ bé</button><button class="chip" data-cat="nha-cua">Nhà cửa</button><button class="chip" data-cat="dien-thoai">Điện thoại</button></div>

<h2 id="deal">Deal hôm nay</h2>
<section class="deals" id="deals">
<div class="deal" data-end="2026-12-31" data-cat="me-be"><img src="https://cf.shopee.vn/file/eff13e9c9993ae3aa444596f1bd76e40" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10.000đ</b><span>Maboo1212 · Siêu thị mẹ bé</span><small>Đơn từ 179.000đ · tới 31/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1563470374014976&amp;signature=70c895414bebbbc6570776f7be6f03d2641c07837d5501bfbde2c89f22080e26&amp;voucherCode=12CCG867">Nhận deal</button></div></div>
<div class="deal" data-end="2027-02-28"><img src="https://cf.shopee.vn/file/vn-11134216-81ztc-mq8kt6pjvh8i24" alt="" loading="lazy"><div class="deal-body"><b>Giảm 80.000đ</b><span>PRAPACK VietNam</span><small>Đơn từ 359.000đ · tới 28/02/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1565024120770560&amp;signature=389587c9b4377b2a7667f9a46bec41a958c139aa0b7102ea9a5c6cc8cfb42430&amp;voucherCode=PRAP92033">Nhận deal</button></div></div>
<div class="deal" data-end="2026-12-31"><img src="https://cf.shopee.vn/file/vn-11134216-7r98o-lyn6adszniodb2" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10%, tối đa 15.000đ</b><span>ArsCris · ArsCstore</span><small>Đơn từ 100.000đ · tới 31/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1565873609936896&amp;signature=3f3d94c0c22e3ae405f8dda75c4e2a812a43c833c149b478889a82531f00afde&amp;voucherCode=12CHA253">Nhận deal</button></div></div>
<div class="deal" data-end="2027-02-01" data-cat="nha-cua"><img src="https://cf.shopee.vn/file/6507003cfc0824471d8319c6586e120f" alt="" loading="lazy"><div class="deal-body"><b>Giảm 10%, tối đa 10.000đ</b><span>Shop Liên Tít · Home Decor</span><small>Đơn từ 0đ · tới 01/02/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1547635821154304&amp;signature=5f1ede8b6c00d19980c67cc84ec5e73d4a2641562baa9ac5614673a6343b9574&amp;voucherCode=LIENGSO10">Nhận deal</button></div></div>
<div class="deal" data-end="2026-12-21" data-cat="dien-thoai"><img src="https://cf.shopee.vn/file/vn-11134216-7ra0g-ma99v5ljx4aa81" alt="" loading="lazy"><div class="deal-body"><b>Giảm 700.000đ</b><span>Điện Thoại Giá Kho Store</span><small>Đơn từ 9.000.000đ · tới 21/12/2026</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1570830481526784&amp;signature=50ca2a6e6d336832bb1e87eebac89c5bd7fd395cb4f22372c3a5437b34add0f7&amp;voucherCode=DIENS10">Nhận deal</button></div></div>
<div class="deal" data-end="2027-03-12" data-cat="dien-thoai"><img src="https://cf.shopee.vn/file/vn-11134216-7ra0g-ma99v5ljx4aa81" alt="" loading="lazy"><div class="deal-body"><b>Giảm 15%, tối đa 20.000đ</b><span>Điện Thoại Giá Kho Store</span><small>Đơn từ 100.000đ · tới 12/03/2027</small><button class="deal-btn" data-url="https://shopee.vn/search?promotionId=1570735933657088&amp;signature=41b8027eb20e1a35e06b523ff7e9b2ad0a5591056c9c436521b91e829525944f&amp;voucherCode=DIENDTG">Nhận deal</button></div></div>
<p class="empty" id="dealsEmpty" style="display:none">Chưa có deal trong nhóm này.</p></section>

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
<div><b id="stPending">0đ</b>Đang chờ</div><div><b id="stConfirmed">0đ</b>Đã xác nhận</div><div><b id="stPaid">0đ</b>Đã trả</div><div><b id="stInvalid">0đ</b>Không hợp lệ</div>
</div><p class="empty" style="margin:10px 0 0">Mỗi đơn, sàn trả hoa hồng cho Vun Vén; bạn nhận lại 45% số hoa hồng đó khi sàn duyệt.</p></section>

<h2 id="vi">Ví hoàn tiền</h2>
<section class="card wallet"><div><b id="walletAvailable">0đ</b><small id="customerCode">Mã khách đang tạo...</small></div><button class="withdraw" id="withdraw">Rút tiền</button></section>

<footer><a href="/chinh-sach">Chính sách hoàn tiền</a> · <a href="https://vunven.com">vunven.com</a><br>Hoàn 45% hoa hồng sàn trả cho Vun Vén. Liên hệ <a href="https://www.threads.net/@vunven.deal" target="_blank" rel="noopener">@vunven.deal</a></footer>
</main>
<nav><a href="#top"><b>⌂</b>Trang chủ</a><a href="#deal"><b>%</b>Deal</a><a href="#lich-su"><b>↺</b>Lịch sử</a><a href="#vi"><b>₫</b>Ví</a></nav>
<div class="sheet" id="sheet"><div class="sheet-box"><h3>Rút tiền</h3><p id="withdrawInfo">Rút từ 10.000đ. Yêu cầu sẽ chờ duyệt.</p><input id="wdAmount" inputmode="numeric" placeholder="Số tiền" style="width:100%;margin-bottom:8px"><input id="wdBank" placeholder="Ngân hàng" style="width:100%;margin-bottom:8px"><input id="wdAccount" inputmode="numeric" placeholder="Số tài khoản" style="width:100%;margin-bottom:8px"><input id="wdName" placeholder="Tên chủ tài khoản" style="width:100%;margin-bottom:10px"><button id="sendWithdraw">Gửi yêu cầu rút</button><button id="closeSheet" style="background:#fff;color:#2B2200;margin-top:8px">Đóng</button></div></div>
<script>
const $=id=>document.getElementById(id);
const PLATS=[["Shopee",/(^|\.)(shopee\.vn|shp\.ee|shope\.ee)$/i],["Lazada",/(^|\.)(lazada\.vn|lzd\.co)$/i],["TikTok Shop",/(^|\.)tiktok\.com$/i],["Tiki",/(^|\.)tiki\.vn$/i],["Vinamilk",/(^|\.)vinamilk\.com\.vn$/i],["Pharmacity",/(^|\.)pharmacity\.vn$/i],["Kingfoodmart",/(^|\.)kingfoodmart\.com$/i],["Kids Plaza",/(^|\.)kidsplaza\.vn$/i],["Con Cưng",/(^|\.)concung\.com$/i],["Mykingdom",/(^|\.)mykingdom\.com\.vn$/i],["Minh Long",/(^|\.)minhlong\.com$/i],["NXB Kim Đồng",/(^|\.)nxbkimdong\.com\.vn$/i],["Lug",/(^|\.)lug\.vn$/i],["K Coffee",/(^|\.)kcoffee\.vn$/i],["Nature Foods",/(^|\.)nfcshop\.com\.vn$/i],["Adidas",/(^|\.)adidas\.com\.vn$/i],["CellphoneS",/(^|\.)cellphones\.com\.vn$/i],["Điện Thoại Vui",/(^|\.)dienthoaivui\.com\.vn$/i],["FPT Shop",/(^|\.)shop\.fpt\.vn$/i],["Bền Computer",/(^|\.)ben\.com\.vn$/i],["Nexhub",/(^|\.)nexhubshop\.vn$/i],["Traveloka",/(^|\.)traveloka\.com$/i],["Trip.com",/(^|\.)vn\.trip\.com$/i],["Klook",/(^|\.)klook\.com$/i],["Vexere",/(^|\.)vexere\.com$/i],["Gotadi",/(^|\.)gotadi\.com$/i],["Atadi",/(^|\.)atadi\.vn$/i]];
let TOKEN=localStorage.getItem("ht_token")||"";
const fmt=n=>new Intl.NumberFormat("vi-VN").format(n||0)+"đ";
async function ensureSession(){const r=await fetch("/api/session",{method:"POST",headers:TOKEN?{Authorization:"Bearer "+TOKEN}:{}});const d=await r.json();if(d.token){TOKEN=d.token;localStorage.setItem("ht_token",TOKEN)}return d}
async function loadMe(){try{await ensureSession();const r=await fetch("/api/me",{headers:{Authorization:"Bearer "+TOKEN}});const d=await r.json();if(!r.ok)return;
$("walletPill").textContent="Ví: "+fmt(d.wallet.available);$("walletAvailable").textContent=fmt(d.wallet.available);
$("customerCode").textContent="Mã khách "+d.customer_code+" · rút từ "+fmt(d.wallet.min_withdraw);
$("stPending").textContent=fmt(d.wallet.pending.amount);$("stConfirmed").textContent=fmt(d.wallet.confirmed.amount);$("stPaid").textContent=fmt(d.wallet.paid.amount);$("stInvalid").textContent=fmt(d.wallet.invalid.amount);
if(d.links&&d.links.length)$("history").innerHTML=d.links.map(x=>'<div class="hist"><b>'+x.platform+'</b> <small>'+new Date(x.created_at).toLocaleString("vi-VN")+'</small><a href="'+x.tracking_url+'" target="_blank" rel="noopener sponsored">'+x.tracking_url+'</a></div>').join("");
}catch(e){}}
function detect(){let u;try{u=new URL($("link").value.trim())}catch(e){$("detect").textContent="Shopee, Lazada, TikTok Shop và các thương hiệu bên dưới.";return null}const p=PLATS.find(x=>x[1].test(u.hostname));$("detect").textContent=p?("Đã nhận diện: "+p[0]):"Link chưa đúng sàn.";return p?u:null}
$("link").addEventListener("input",detect);
function saveHist(platform,link){let h=[];try{h=JSON.parse(localStorage.getItem("ht_history")||"[]")}catch(e){}h.unshift({platform,link,time:Date.now()});localStorage.setItem("ht_history",JSON.stringify(h.slice(0,20)));renderHist()}
function renderHist(){let h=[];try{h=JSON.parse(localStorage.getItem("ht_history")||"[]")}catch(e){}if(!h.length)return;$("history").innerHTML=h.map(x=>'<div class="hist"><b>'+x.platform+'</b> <small>'+new Date(x.time).toLocaleString("vi-VN")+'</small><a href="'+x.link+'" target="_blank" rel="noopener sponsored">'+x.link+'</a></div>').join("")}
renderHist();loadMe();
async function makeLink(url){await ensureSession();const r=await fetch("/api/link",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+TOKEN},body:JSON.stringify({url})});const d=await r.json();if(d.token){TOKEN=d.token;localStorage.setItem("ht_token",TOKEN)}if(!r.ok||!d.link)throw new Error("bad");loadMe();return d}
$("go").addEventListener("click",async()=>{const msg=$("msg"),btn=$("go");msg.className="msg";$("result").style.display="none";const u=detect();if(!u){msg.className="msg err";msg.textContent="Link này chưa thuộc thương hiệu hoàn tiền nhé.";return}btn.disabled=true;btn.textContent="Đang tạo...";try{const d=await makeLink(u.href);$("out").href=d.link;$("out").textContent=d.link;$("result").style.display="block";msg.className="msg ok";msg.textContent="Xong. Bấm link rồi mua như thường nhé.";saveHist(d.platform||"Hoàn tiền",d.link)}catch(e){msg.className="msg err";msg.textContent="Chưa tạo được link, thử lại sau ít phút nhé."}finally{btn.disabled=false;btn.textContent="Tạo link"}});
document.querySelectorAll(".deal-btn").forEach(btn=>btn.addEventListener("click",async()=>{btn.disabled=true;btn.textContent="Đang tạo link...";try{const d=await makeLink(btn.dataset.url);saveHist(d.platform||"Shopee",d.link);window.open(d.link,"_blank","noopener");btn.textContent="Đã mở link"}catch(e){btn.textContent="Thử lại sau ít phút"}finally{btn.disabled=false}}));
document.querySelectorAll(".brand-link").forEach(btn=>btn.addEventListener("click",async()=>{btn.disabled=true;try{const d=await makeLink(btn.dataset.url);saveHist(d.platform||"Hoàn tiền",d.link);window.open(d.link,"_blank","noopener")}catch(e){}finally{btn.disabled=false}}));
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("out").href);$("copy").textContent="Đã sao chép"}catch(e){$("copy").textContent="Giữ link để sao chép"}});
const today=new Date(Date.now()+7*36e5).toISOString().slice(0,10);
document.querySelectorAll(".deal[data-end]").forEach(d=>{if(d.dataset.end<today)d.remove()});
function filterDeals(cat){let n=0;document.querySelectorAll(".deal").forEach(d=>{const on=!cat||d.dataset.cat===cat;d.style.display=on?"":"none";if(on)n++});$("dealsEmpty").style.display=n?"none":"block"}
document.querySelectorAll(".chip").forEach(c=>c.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");filterDeals(c.dataset.cat)}));
filterDeals("");
$("withdraw").addEventListener("click",()=>$("sheet").classList.add("open"));
$("closeSheet").addEventListener("click",()=>$("sheet").classList.remove("open"));
$("sheet").addEventListener("click",e=>{if(e.target.id==="sheet")$("sheet").classList.remove("open")});
$("sendWithdraw").addEventListener("click",async()=>{const btn=$("sendWithdraw");btn.disabled=true;btn.textContent="Đang gửi...";try{await ensureSession();const r=await fetch("/api/withdraw",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+TOKEN},body:JSON.stringify({amount:Number($("wdAmount").value.replace(/[^0-9]/g,"")),bank_name:$("wdBank").value,account_number:$("wdAccount").value,account_name:$("wdName").value})});const d=await r.json();if(!r.ok)throw new Error(d.error||"bad");$("withdrawInfo").textContent="Đã gửi yêu cầu rút "+fmt(d.amount)+", chờ duyệt.";loadMe()}catch(e){$("withdrawInfo").textContent="Chưa gửi được. Kiểm số dư, tối thiểu 10.000đ và thông tin ngân hàng."}finally{btn.disabled=false;btn.textContent="Gửi yêu cầu rút"}});
</script></body></html>`;
const POLICY = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chính sách hoàn tiền · Vun Vén</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>body{margin:0;font-family:"Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",sans-serif;text-rendering:optimizeLegibility;background:#FFF8D6;color:#2B2200;font-size:13px;line-height:1.6}.wrap{max-width:480px;margin:0 auto;padding:20px 16px 36px}h1{font-size:18px}h2{font-size:14px;margin:20px 0 6px}.card{background:#fff;border:1px solid #F3EAC2;border-radius:14px;padding:14px 16px;margin-top:10px}a{color:#8A5A00;font-weight:700}</style></head><body><main class="wrap"><a href="/">← Hoàn tiền</a><h1>Chính sách hoàn tiền</h1><div class="card"><b>Hoàn 45% hoa hồng sàn trả cho Vun Vén</b>, không phải 45% giá đơn hàng. Giá bạn trả không đổi. Ví dụ sàn trả 20.000đ thì bạn nhận 9.000đ.</div><h2>Điều kiện ghi nhận</h2><div class="card"><ul><li>Mua ngay trong phiên bấm link hoàn tiền, không bấm link quảng cáo khác sau đó.</li><li>Đơn giao thành công, không huỷ, không hoàn hàng.</li><li>Ngành hàng có hoa hồng. Hoa hồng 0% thì tiền hoàn là 0đ.</li><li>Tiền hoàn chỉ tính sau khi sàn xác nhận và duyệt hoa hồng cho Vun Vén.</li></ul></div><h2>Khi nào nhận tiền</h2><div class="card">Sau khi đơn qua thời gian đổi trả và sàn duyệt hoa hồng. Vun Vén đối soát theo mã riêng trong link rồi chuyển khoản ngân hàng Việt Nam. Ví tự động cộng 45% hoa hồng đã xác nhận. Rút từ 10.000đ, chờ Vun Vén duyệt và chuyển khoản.</div><h2>Mức hoàn từng thương hiệu</h2><div class="card">Mức Hoàn tới trên mỗi thương hiệu bằng 45% hoa hồng cao nhất thương hiệu đó trả cho Vun Vén. Hoa hồng thật theo ngành hàng, sản phẩm, khách mới hoặc khách cũ và mức trần của từng chương trình, nên tiền hoàn từng đơn có thể thấp hơn mức Hoàn tới. Lazada và TikTok Shop hoa hồng cao nên hoàn nhiều hơn, điện tử và vé máy bay hoa hồng thấp nên hoàn ít hơn.</div><h2>Số tiền hoàn</h2><div class="card">Phụ thuộc hoa hồng sàn duyệt cho từng đơn, Vun Vén không báo số dự kiến. Công thức: bạn nhận 45% hoa hồng sàn trả.</div><h2>Link dán được</h2><div class="card">Link sản phẩm của các sàn và thương hiệu trên trang hoàn tiền, hoặc link rút gọn khi bấm Chia sẻ. Link trang chủ, link shop, link danh mục có thể không ghi nhận được.</div><div class="card">Link tạo ra là link tiếp thị liên kết của Vun Vén. Bạn không trả thêm đồng nào.</div></main></body></html>`;
const PUB = "5603233075399169102";
const CAMPS = [
  {name:"shopee", camp:"4751584435713464237", re:/(^|\.)(shopee\.vn|shp\.ee|shope\.ee)$/i},
  {name:"lazada", camp:"5087153089503673507", re:/(^|\.)(lazada\.vn|lzd\.co)$/i},
  {name:"tiktok", camp:"6648523843406889655", re:/(^|\.)tiktok\.com$/i},
  {name:"tiki", camp:"4348614231480407268", re:/(^|\.)tiki\.vn$/i},
  {name:"vinamilk", camp:"7029539453233564544", re:/(^|\.)vinamilk\.com\.vn$/i},
  {name:"pharmacity", camp:"6984807202822137354", re:/(^|\.)pharmacity\.vn$/i},
  {name:"kingfoodmart", camp:"6957824399262393441", re:/(^|\.)kingfoodmart\.com$/i},
  {name:"kidsplaza", camp:"6923223911488978831", re:/(^|\.)kidsplaza\.vn$/i},
  {name:"concung", camp:"5204532880919025215", re:/(^|\.)concung\.com$/i},
  {name:"mykingdom", camp:"6031578642158669564", re:/(^|\.)mykingdom\.com\.vn$/i},
  {name:"minhlong", camp:"5833135818659968932", re:/(^|\.)minhlong\.com$/i},
  {name:"kimdong", camp:"5793086865419459158", re:/(^|\.)nxbkimdong\.com\.vn$/i},
  {name:"lug", camp:"5199030632523966380", re:/(^|\.)lug\.vn$/i},
  {name:"kcoffee", camp:"6583231108669388391", re:/(^|\.)kcoffee\.vn$/i},
  {name:"naturefoods", camp:"6547057752207582032", re:/(^|\.)nfcshop\.com\.vn$/i},
  {name:"adidas", camp:"5493145244551778830", re:/(^|\.)adidas\.com\.vn$/i},
  {name:"cellphones", camp:"6259155740535091857", re:/(^|\.)cellphones\.com\.vn$/i},
  {name:"dienthoaivui", camp:"6685985692750012237", re:/(^|\.)dienthoaivui\.com\.vn$/i},
  {name:"fptshop", camp:"5435099929889863775", re:/(^|\.)shop\.fpt\.vn$/i},
  {name:"bencomputer", camp:"6544141033462679814", re:/(^|\.)ben\.com\.vn$/i},
  {name:"nexhub", camp:"6963715724066451812", re:/(^|\.)nexhubshop\.vn$/i},
  {name:"traveloka", camp:"6654251588167732819", re:/(^|\.)traveloka\.com$/i},
  {name:"trip", camp:"6455552313033835511", re:/(^|\.)vn\.trip\.com$/i},
  {name:"klook", camp:"4704521809526929067", re:/(^|\.)klook\.com$/i},
  {name:"vexere", camp:"5222734619328835827", re:/(^|\.)vexere\.com$/i},
  {name:"gotadi", camp:"4348614230663030600", re:/(^|\.)gotadi\.com$/i},
  {name:"atadi", camp:"4420497792266085742", re:/(^|\.)atadi\.vn$/i}
];
const RATE=0.45, MIN_WITHDRAW=10000;
const now=()=>Date.now();
const rid=(n=12)=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return [...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,n*1.4).replace(/[^a-z0-9]/g,'').slice(0,20)};
async function sha(s){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const json=(o,s=200)=>Response.json(o,{status:s,headers:{'cache-control':'no-store'}});
async function customer(req,env,create=false){
  const auth=req.headers.get('authorization')||'';
  const token=auth.startsWith('Bearer ')?auth.slice(7):'';
  if(token){const c=await env.DB.prepare('SELECT * FROM customers WHERE token_hash=?').bind(await sha(token)).first();if(c){await env.DB.prepare('UPDATE customers SET last_seen_at=? WHERE id=?').bind(now(),c.id).run();return {customer:c,token}}}
  if(!create)return null;
  const id='c'+rid(16), code='VV-'+rid(8).toUpperCase(), newToken=rid(28)+rid(28);
  await env.DB.prepare('INSERT INTO customers(id,code,token_hash,created_at,last_seen_at) VALUES(?,?,?,?,?)').bind(id,code,await sha(newToken),now(),now()).run();
  return {customer:{id,code},token:newToken,created:true};
}
async function wallet(env,cid){
  const tx=await env.DB.prepare("SELECT state,COUNT(*) n,COALESCE(SUM(cashback),0) amount FROM transactions WHERE customer_id=? GROUP BY state").bind(cid).all();
  const wd=await env.DB.prepare("SELECT state,COALESCE(SUM(amount),0) amount,COUNT(*) n FROM withdrawals WHERE customer_id=? GROUP BY state").bind(cid).all();
  const by={pending:{n:0,amount:0},confirmed:{n:0,amount:0},invalid:{n:0,amount:0}};
  for(const r of tx.results||[]) if(by[r.state]) by[r.state]={n:r.n,amount:r.amount};
  let reserved=0,paid=0,paidN=0;
  for(const r of wd.results||[]){if(r.state==='pending_approval'||r.state==='approved')reserved+=r.amount;if(r.state==='paid'){paid+=r.amount;paidN=r.n}}
  return {pending:by.pending,confirmed:by.confirmed,invalid:by.invalid,paid:{n:paidN,amount:paid},reserved,available:Math.max(0,by.confirmed.amount-reserved-paid),min_withdraw:MIN_WITHDRAW,rate:RATE};
}
function mapState(raw,isConfirmed){
  const s=String(raw??'').toLowerCase();
  if(['0','13','rejected','cancelled','canceled','invalid'].includes(s))return 'invalid';
  if((s==='1'||s==='approved'||s==='confirmed')&&(isConfirmed===1||isConfirmed===true||String(isConfirmed)==='1'))return 'confirmed';
  return 'pending';
}
async function upsertTx(env,r){
  const sub=r._extra?.sub_params||r.sub_params||{};
  const utm=String(r.utm_source||'');
  const sub1=String(r.sub1||sub.sub1||'');
  let link=null;
  if(utm)link=await env.DB.prepare('SELECT * FROM links WHERE id=?').bind(utm).first();
  if(!link&&sub1)link=await env.DB.prepare('SELECT * FROM links WHERE sub_id=?').bind(sub1).first();
  if(!link)return false;
  const commission=Math.max(0,Math.round(Number(r.commission||r.payout||0)));
  const cashback=Math.floor(commission*RATE);
  const state=mapState(r.status,r.is_confirmed);
  const tid=String(r.transaction_id||r.id||'');
  if(!tid)return false;
  await env.DB.prepare(`INSERT INTO transactions(transaction_id,customer_id,link_id,merchant,order_value,commission,cashback,raw_status,is_confirmed,state,transaction_time,updated_at,raw_json)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(transaction_id) DO UPDATE SET customer_id=excluded.customer_id,link_id=excluded.link_id,merchant=excluded.merchant,order_value=excluded.order_value,commission=excluded.commission,cashback=excluded.cashback,raw_status=excluded.raw_status,is_confirmed=excluded.is_confirmed,state=excluded.state,transaction_time=excluded.transaction_time,updated_at=excluded.updated_at,raw_json=excluded.raw_json`)
    .bind(tid,link.customer_id,link.id,String(r.merchant||link.platform),Math.round(Number(r.transaction_value||r.order_value||0)),commission,cashback,String(r.status??''),Number(r.is_confirmed||0),state,String(r.transaction_time||r.time||''),now(),JSON.stringify(r).slice(0,8000)).run();
  return true;
}
async function syncAccessTrade(env){
  if(!env.AT_API_TOKEN)return {skipped:'missing_token'};
  let matched=0,received=0;
  const until=new Date(), since=new Date(Date.now()-90*864e5);
  for(let page=1;page<=20;page++){
    const u=new URL('https://api.accesstrade.vn/v1/transactions');
    u.searchParams.set('since',since.toISOString());u.searchParams.set('until',until.toISOString());u.searchParams.set('page',page);u.searchParams.set('limit','100');
    const r=await fetch(u,{headers:{Authorization:'Token '+env.AT_API_TOKEN,'Content-Type':'application/json'}});
    if(!r.ok)throw new Error('sync_http_'+r.status);
    const d=await r.json(), rows=d.data||[];received+=rows.length;
    for(const row of rows)if(await upsertTx(env,row))matched++;
    if(rows.length<100)break;
  }
  await env.DB.prepare('INSERT INTO sync_runs(source,received,matched,created_at) VALUES(?,?,?,?)').bind('api',received,matched,now()).run();
  return {received,matched};
}
const adminOk=(req,env)=>env.ADMIN_SECRET&&req.headers.get('x-admin-secret')===env.ADMIN_SECRET;
export default {
  async scheduled(event,env,ctx){ctx.waitUntil(syncAccessTrade(env).catch(()=>{}))},
  async fetch(req,env){
    const u=new URL(req.url);
    try{
      if(u.pathname==='/api/session'&&req.method==='POST'){const s=await customer(req,env,true);return json({token:s.token,customer_code:s.customer.code,created:!!s.created})}
      if(u.pathname==='/api/me'&&req.method==='GET'){
        const s=await customer(req,env);if(!s)return json({error:'unauthorized'},401);
        const links=await env.DB.prepare('SELECT id,platform,tracking_url,created_at FROM links WHERE customer_id=? ORDER BY created_at DESC LIMIT 20').bind(s.customer.id).all();
        const txs=await env.DB.prepare('SELECT transaction_id,merchant,order_value,commission,cashback,state,transaction_time FROM transactions WHERE customer_id=? ORDER BY updated_at DESC LIMIT 50').bind(s.customer.id).all();
        const wds=await env.DB.prepare('SELECT id,amount,state,created_at FROM withdrawals WHERE customer_id=? ORDER BY created_at DESC LIMIT 20').bind(s.customer.id).all();
        return json({customer_code:s.customer.code,wallet:await wallet(env,s.customer.id),links:links.results,transactions:txs.results,withdrawals:wds.results});
      }
      if(u.pathname==='/api/link'&&req.method==='POST'){
        const s=await customer(req,env,true);const b=await req.json().catch(()=>({}));
        let t;try{t=new URL(b.url)}catch(e){return json({error:'bad_url'},400)}
        const plat=CAMPS.find(c=>c.re.test(t.hostname));if(!plat)return json({error:'unsupported_platform'},400);
        if(plat.name==='lazada'&&!t.searchParams.has('referer'))t.searchParams.set('referer','at-kol');
        const linkId='l'+rid(16), subId='vv_'+s.customer.id.slice(1,9)+'_'+linkId.slice(1,11);
        const link='https://go.isclix.com/deep_link/'+PUB+'/'+plat.camp+'?url='+encodeURIComponent(t.href)+'&sub1='+subId+'&sub2='+plat.name+'&sub3='+s.customer.id+'&utm_source='+linkId+'&utm_medium=cashback&utm_campaign=hoantien';
        await env.DB.prepare('INSERT INTO links(id,customer_id,platform,target_url,tracking_url,sub_id,created_at) VALUES(?,?,?,?,?,?,?)').bind(linkId,s.customer.id,plat.name,t.href,link,subId,now()).run();
        return json({link,platform:plat.name,link_id:linkId,customer_code:s.customer.code,token:s.created?s.token:undefined});
      }
      if(u.pathname==='/api/withdraw'&&req.method==='POST'){
        const s=await customer(req,env);if(!s)return json({error:'unauthorized'},401);
        const b=await req.json().catch(()=>({}));const amount=Math.round(Number(b.amount||0));
        const w=await wallet(env,s.customer.id);
        if(amount<MIN_WITHDRAW)return json({error:'below_minimum',min_withdraw:MIN_WITHDRAW},400);
        if(amount>w.available)return json({error:'insufficient_balance',available:w.available},400);
        if(!b.bank_name||!b.account_number||!b.account_name)return json({error:'missing_bank'},400);
        const id='w'+rid(16);
        await env.DB.prepare('INSERT INTO withdrawals(id,customer_id,amount,bank_name,account_number,account_name,state,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)')
          .bind(id,s.customer.id,amount,String(b.bank_name).slice(0,80),String(b.account_number).replace(/\s/g,'').slice(0,40),String(b.account_name).slice(0,100),'pending_approval',now(),now()).run();
        return json({id,state:'pending_approval',amount,wallet:await wallet(env,s.customer.id)});
      }
      if(u.pathname.startsWith('/api/postback/')){
        if(!env.POSTBACK_SECRET||u.pathname!=='/api/postback/'+env.POSTBACK_SECRET)return json({error:'not_found'},404);
        const q=Object.fromEntries(u.searchParams);let body={};
        if(req.method==='POST')body=await req.json().catch(async()=>Object.fromEntries(new URLSearchParams(await req.text())));
        const r={...q,...body};r.sub_params={sub1:r.sub1||r.sub_id||''};
        const matched=await upsertTx(env,r);
        await env.DB.prepare('INSERT INTO sync_runs(source,received,matched,created_at) VALUES(?,?,?,?)').bind('postback',1,matched?1:0,now()).run();
        return json({ok:true,matched});
      }
      if(u.pathname==='/api/admin/sync'&&req.method==='POST'){
        if(!adminOk(req,env))return json({error:'unauthorized'},401);
        const b=await req.json().catch(()=>({}));let matched=0;const rows=b.transactions||[];
        for(const r of rows)if(await upsertTx(env,r))matched++;
        await env.DB.prepare('INSERT INTO sync_runs(source,received,matched,created_at) VALUES(?,?,?,?)').bind('admin',rows.length,matched,now()).run();
        return json({received:rows.length,matched});
      }
      if(u.pathname==='/api/admin/withdrawals'&&req.method==='GET'){
        if(!adminOk(req,env))return json({error:'unauthorized'},401);
        const rows=await env.DB.prepare('SELECT w.*,c.code customer_code FROM withdrawals w JOIN customers c ON c.id=w.customer_id ORDER BY w.created_at DESC LIMIT 100').all();
        return json({withdrawals:rows.results});
      }
      if(u.pathname==='/api/admin/withdrawal'&&req.method==='POST'){
        if(!adminOk(req,env))return json({error:'unauthorized'},401);
        const b=await req.json().catch(()=>({}));
        if(!['approved','paid','rejected'].includes(b.state))return json({error:'bad_state'},400);
        const r=await env.DB.prepare('UPDATE withdrawals SET state=?,updated_at=?,note=? WHERE id=?').bind(b.state,now(),String(b.note||''),String(b.id||'')).run();
        return json({ok:r.meta.changes>0});
      }
      if(u.pathname==='/api/health')return json({ok:true,db:!!env.DB,api_sync:!!env.AT_API_TOKEN,postback:!!env.POSTBACK_SECRET,rate:RATE});
      if(u.pathname==='/chinh-sach')return new Response(POLICY,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'public,max-age=60'}});
      return new Response(HTML,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'public,max-age=60'}});
    }catch(e){return json({error:'server_error'},500)}
  }
};
