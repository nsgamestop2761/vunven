/* =========================================================
   VUN VÉN — TUYỂN DỤNG, VUN VÉN NHÀ, BLOG  (chỉ cần sửa file này)
   Danh sách để trống [] thì trang chủ tự hiện dòng "Chưa có…".
   Tin mới nhất để trên cùng.
   ========================================================= */

/* true = trang chủ hiện lại các mục cũ (Giá tốt, Mua theo nhu cầu, Chỉ mua cái cần, Được tin dùng, Mẹo ngắn) */
const SHOW_OLD_HOME = false;

/* ---------- Các ô ở trang chủ ----------
   Ô chưa có link thì chưa hiện. Ô nhà, việc chỉ hiện khi có tin thật (không có mau: true).
   Có tin thật thì đổi thêm homes, jobs trong SHOW ở assets/app.js, và noindex thành index ở nha.html, viec-lam.html. */
const HUB = [
  { icon: "viec", name: "Vun vén thu nhập", line: "Việc làm thêm, tuyển dụng", link: "viec-lam.html" },
  { icon: "nha", name: "Vun vén nhà", line: "Nhà cho thuê, nhà bán, đồ cần sắm", link: "nha.html" },
  { icon: "khoe", name: "Vun vén sức khoẻ", line: "Gói bảo hiểm nào hợp với bạn", link: "" },
  { icon: "the", name: "Vun vén thẻ", line: "Thẻ tín dụng nào hợp với bạn", link: "the-tin-dung.html" },
  { icon: "blog", name: "Vun vén kinh nghiệm", line: "Review đồ, hướng dẫn mua online", link: "blog.html" }
];

/* ---------- 1. Kiếm thêm thu nhập (tin tuyển dụng) ----------
   { title: "Tên việc", pay: "Mức trả", place: "Nơi làm", time: "Giờ làm",
     kind: "Bán thời gian", viec: ["Việc cần làm"], can: ["Yêu cầu"], duoc: ["Quyền lợi"],
     desc: "Mô tả 1–2 câu", photo: "tên file trong assets/img hoặc URL", date: "23/12/2026", link: "link ứng tuyển" }
   Chỉ bắt buộc title và link. Hết tuyển thì xoá dòng đó.
   mau: true = tin mẫu, có nhãn "Tin mẫu", không có nút liên hệ. Có tin thật là tin mẫu tự ẩn. */
const JOBS = [
  { mau: true, photo: "assets/img/mau/dong-goi.svg", title: "Phụ đóng gói hàng theo giờ", pay: "30.000₫/giờ", kind: "Bán thời gian", place: "Quận mẫu", time: "Ca tối, 18:00 đến 21:00",
    desc: "Xếp hàng vào hộp, dán nhãn. Không cần kinh nghiệm.",
    viec: ["Lấy hàng theo phiếu, xếp vào hộp", "Dán nhãn, để đúng kệ chờ giao"],
    can: ["Đi được ít nhất 3 buổi một tuần", "Bê được thùng khoảng 10 kg"],
    duoc: ["Trả công cuối mỗi tuần", "Có người chỉ việc buổi đầu"] },
  { mau: true, photo: "assets/img/mau/quan-nuoc.svg", title: "Phụ quán nước buổi sáng", pay: "28.000₫/giờ", kind: "Bán thời gian", place: "Quận mẫu", time: "Ca sáng, 6:00 đến 11:00",
    desc: "Nhận món, pha nước theo công thức có sẵn, dọn bàn.",
    viec: ["Ghi món, tính tiền", "Pha nước theo công thức của quán", "Dọn bàn, rửa ly"],
    can: ["Dậy sớm được", "Chưa biết pha thì quán chỉ"],
    duoc: ["Ăn sáng tại quán", "Đổi ca được nếu báo trước một ngày"] }
];

/* ---------- 2. Vun vén nhà ----------
   Tin cho thuê (dán vào trong HOMES = [ ... ], ngăn nhau bằng dấu phẩy):
   { loai: "thue", tieu_de: "", gia_thang: "", dien_tich_m2: "", quan: "Quận 1", phuong_xa: "tên phường mới", loai_nha: "Phòng trọ", mo_ta: "",
     gia_dien: "", gia_nuoc: "", phi_khac: "", tien_coc: "", anh: ["ảnh 1", "ảnh 2"] (tên file trong assets/img hoặc URL, ảnh đầu là ảnh chính),
     ngay_dang: "23/12/2026", ngay_het_han: "23/01/2027", lien_he: "số điện thoại hoặc link", vai_tro_nguoi_dang: "Chủ nhà" }
   Nên có thêm: gac, ve_sinh_rieng, gio_giac, cho_de_xe, nau_an, thu_cung, noi_that, ngay_vao_o, thoat_nan

   Tin bán:
   { loai: "ban", tieu_de: "", gia_ban: "", gia_moi_m2: "", dien_tich_theo_so_m2: "", quan: "Quận 1", phuong_xa: "tên phường mới", loai_nha: "Phòng trọ", mo_ta: "",
     giay_to: "", dang_the_chap: "", kieu_dung_ten: "", anh: [""], ngay_dang: "", ngay_het_han: "", lien_he: "", vai_tro_nguoi_dang: "" }
   Nên có thêm: dien_tich_thuc_te_m2, ai_chiu_thue_phi, quy_hoach, duong_vao, so_phong_ngu, so_tang

   Ô bắt buộc bỏ trống thì trang ghi "Chưa ghi". Qua ngay_het_han thì tin tự ẩn.
   mau: true = tin mẫu, tự ẩn khi có tin thật.
   Nhà đã cho thuê hoặc đã bán: thêm  xong: true                                      */
const HOMES = [
  { mau: true, loai: "thue", loai_nha: "Phòng trọ", tieu_de: "Phòng trọ có gác, vệ sinh riêng", gia_thang: "3.000.000₫/tháng", dien_tich_m2: "20", quan: "Quận mẫu", phuong_xa: "Phường A",
    gia_dien: "3.500₫/kWh", gia_nuoc: "100.000₫/người", phi_khac: "Wifi, rác 100.000₫/tháng", tien_coc: "1 tháng",
    gac: true, ve_sinh_rieng: true, gio_giac: "Tự do", cho_de_xe: "Có, miễn phí", nau_an: true,
    anh: ["assets/img/mau/phong.svg", "assets/img/mau/bep.svg", "assets/img/mau/ve-sinh.svg"],
    ngay_dang: "Ngày đăng tin", ngay_het_han: "Ngày tin tự ẩn", vai_tro_nguoi_dang: "Chủ nhà" },
  { mau: true, loai: "ban", loai_nha: "Nhà riêng", tieu_de: "Nhà một trệt một lầu, 2 phòng ngủ", gia_ban: "2,5 tỷ", gia_moi_m2: "50 triệu/m²", dien_tich_theo_so_m2: "50", quan: "Quận mẫu", phuong_xa: "Phường B",
    giay_to: "Sổ riêng", dang_the_chap: "Không", kieu_dung_ten: "Một người", so_phong_ngu: "2", so_tang: "2", duong_vao: "Hẻm xe máy",
    anh: ["assets/img/mau/nha.svg", "assets/img/mau/bep.svg"],
    ngay_dang: "Ngày đăng tin", ngay_het_han: "Ngày tin tự ẩn", vai_tro_nguoi_dang: "Chủ nhà" }
];

/* Các quận để chọn (tên cũ, vì mọi người còn quen gọi vậy). Tin ghi quan: "..." đúng y tên ở đây.
   Quận nào có tin thì tự hiện số tin và lên đầu. */
const HOME_CITY = "TP.HCM";
const HOME_DISTRICTS = ["Quận 1", "Quận 2", "Quận 3", "Quận 4", "Quận 5", "Quận 6", "Quận 7", "Quận 8", "Quận 9", "Quận 10", "Quận 11", "Quận 12", "Bình Tân", "Bình Thạnh", "Gò Vấp", "Phú Nhuận", "Tân Bình", "Tân Phú", "Thủ Đức", "Bình Chánh", "Cần Giờ", "Củ Chi", "Hóc Môn", "Nhà Bè"];
/* Quận có từ bấy nhiêu tin trở lên mới hiện bộ lọc */
const HOME_FILTER_MIN = 5;

/* Link nhận tin nhà (Zalo, form…). Có link thì nút "Gửi tin nhà" và dòng báo tin sai mới hiện */
const HOME_CONTACT = "";

const HOME_TEXT = {
  about: "Tin thuê và bán do chủ nhà gửi, Vun Vén xem lại trước khi đăng. Bạn liên hệ thẳng chủ nhà.",
  empty: "Chưa có tin nào.",
  emptyAsk: "Chưa có tin nào. Có nhà cần cho thuê hoặc bán thì gửi Vun Vén nhé.",
  deposit: "Xem nhà tận nơi rồi hãy đặt cọc. Vun Vén không giữ cọc và không thu tiền của người thuê, người mua.",
  report: "Tin sai, hoặc nhà đã cho thuê, đã bán? Báo Vun Vén",
  checkIntro: "Có rồi thì đánh dấu. Món nào chưa cần, cứ để đó.",
  affiliate: "Đây là link tiếp thị liên kết. Giá bạn trả không đổi, Vun Vén có thể nhận hoa hồng."
};

const HOME_ASK = [
  { title: "Hỏi gì trước khi đặt cọc", items: [
    "Giá phòng đã gồm những gì? Wifi, rác, giữ xe tính riêng bao nhiêu?",
    "Điện, nước tính giá nào? Cho xem hoá đơn tháng gần nhất được không?",
    "Cọc mấy tháng? Khi nào được trả lại, khi nào mất?",
    "Muốn dọn đi sớm thì báo trước bao lâu?",
    "Người nhận cọc có đúng là chủ nhà không? Xin xem giấy tờ.",
    "Mấy giờ đóng cổng? Về trễ thì mở cửa cách nào?",
    "Được nấu ăn trong phòng không? Dùng bếp loại nào?",
    "Hư điện, hư nước thì ai sửa, ai trả tiền?",
    "Có cháy thì chạy lối nào ngoài cửa chính?",
    "Chủ nhà có đưa hợp đồng để đăng ký tạm trú không?"
  ] },
  { title: "Hỏi gì trước khi cọc mua nhà", note: "Tiền lớn thì nên nhờ luật sư hoặc công chứng viên xem giấy tờ trước khi cọc.", items: [
    "Cho xem sổ bản gốc được không? Tên trên sổ có khớp căn cước không?",
    "Những ai phải ký bán? Vợ, chồng, người đồng sở hữu đã đồng ý chưa?",
    "Nhà có đang thế chấp không? Nếu có thì khi nào xoá?",
    "Đã hỏi văn phòng đăng ký đất đai về thế chấp, ngăn chặn chưa?",
    "Có vướng quy hoạch, mở đường không? Tra ngày nào?",
    "Diện tích, số tầng ngoài thực tế có khớp với giấy tờ không?",
    "Ai chịu thuế và phí sang tên?",
    "Giấy cọc có ghi ngày công chứng và khi nào được trả lại cọc không?"
  ] }
];

/* Checklist đồ nhà nào cũng cần. Khách tích được, máy tự nhớ.
   Món có thêm link: "link affiliate" thì tên món bấm được, và trang tự hiện dòng báo link tiếp thị. */
const HOME_CHECKLIST = [
  { group: "Ngày đầu tiên", note: "Ngủ được, tắm được, khoá được cửa.", items: [
    { name: "Ổ khoá riêng", note: "Thay ngay ngày nhận phòng. Chìa cũ không biết ai còn giữ." },
    { name: "Nệm hoặc chiếu", note: "Đo chỗ nằm trước khi đặt nệm." },
    { name: "Gối, chăn, ga", note: "Hai bộ ga để thay nhau giặt là đủ." },
    { name: "Quạt điện", note: "Phòng có máy lạnh vẫn nên có một cái." },
    { name: "Khăn, bàn chải, dầu gội, xà phòng", note: "Mang từ nhà cũ được thì khỏi mua." },
    { name: "Giấy vệ sinh", note: "Mua một lốc nhỏ trước." },
    { name: "Xô và chậu", note: "Dùng để giặt, lau nhà và trữ nước." },
    { name: "Ổ cắm nối dài", note: "Chọn loại có công tắc. Đừng cắm nhiều bếp, ấm cùng lúc." },
    { name: "Túi đựng giấy tờ", note: "Hợp đồng thuê, biên nhận cọc, ảnh chụp phòng lúc nhận." }
  ] },
  { group: "Tuần đầu", note: "Nấu được bữa cơm, dọn được cái nhà.", items: [
    { name: "Nồi cơm điện", note: "Chọn cỡ theo số người ăn, đừng theo khuyến mãi." },
    { name: "Bếp", note: "Hỏi chủ nhà cho dùng bếp loại nào rồi hãy mua." },
    { name: "Một nồi, một chảo", note: "Dùng quen rồi hãy mua thêm cỡ khác." },
    { name: "Dao, kéo, thớt", note: "Hai thớt để tách đồ sống và đồ chín." },
    { name: "Ấm đun nước", note: "Có ấm rồi thì chưa cần bình thuỷ điện." },
    { name: "Chén, đũa, muỗng, ly", note: "Đủ số người ở, thêm hai bộ cho khách." },
    { name: "Rổ, thau", note: "Một cỡ vừa rửa rau là đủ." },
    { name: "Chổi, hốt rác, cây lau nhà", note: "Nhà nhỏ thì chưa cần máy hút bụi." },
    { name: "Nước rửa chén, nước giặt, nước lau sàn", note: "Mua chai nhỏ thử mùi trước." },
    { name: "Cọ bồn cầu", note: "Mua ngay lần đi chợ đầu, đừng đợi." },
    { name: "Thùng rác có nắp", note: "Một cái cho bếp là quan trọng nhất." },
    { name: "Móc áo, đồ phơi", note: "Đếm số áo rồi hãy mua móc." }
  ] },
  { group: "Phòng khi có chuyện", note: "Mong là không dùng tới, nhưng nên có.", items: [
    { name: "Bình chữa cháy xách tay", note: "Để chỗ dễ lấy. Cả nhà đều phải biết dùng." },
    { name: "Thiết bị báo khói", note: "Thử chuông và thay pin theo hướng dẫn của hãng." },
    { name: "Mặt nạ phòng độc", note: "Mỗi người một cái, để gần chỗ ngủ." },
    { name: "Búa, kìm cộng lực", note: "Để phá khoá, mở lối ra khi cần." },
    { name: "Thang dây hoặc dây hạ chậm", note: "Cho nhà ở tầng cao. Đo đủ dài trước khi mua." },
    { name: "Đèn pin", note: "Để một chỗ cố định, cúp điện mò cũng thấy." },
    { name: "Hộp sơ cứu", note: "Băng gạc, nước muối sinh lý, nhiệt kế. Xem hạn dùng mỗi năm." },
    { name: "Tua vít, thước dây", note: "Lắp đồ và đo chỗ trước khi mua đồ lớn." }
  ] },
  { group: "Từ từ rồi mua", note: "Ở một tháng rồi mới biết mình có cần không.", items: [
    { name: "Tủ lạnh", note: "Nấu ăn thường xuyên thì mua sớm. Ăn ngoài nhiều thì đợi." },
    { name: "Máy giặt", note: "Hỏi chủ nhà có chỗ đặt và đường nước chưa." },
    { name: "Tủ hoặc giá treo đồ", note: "Đo lối vào và cầu thang trước." },
    { name: "Bàn, ghế làm việc", note: "Ngồi mỗi ngày thì đáng tiền hơn đồ trang trí." },
    { name: "Kệ giày", note: "Dưới năm đôi thì chưa cần." },
    { name: "Máy sấy tóc, bàn ủi", note: "Mượn hoặc mang từ nhà cũ được thì khỏi mua." }
  ] }
];
const HOME_SKIP = { title: "Đừng phí tiền vội", items: [
    "Bộ nồi năm, bảy món. Phần lớn sẽ nằm trong tủ.",
    "Kệ và tủ khi chưa đo phòng.",
    "Đồ trang trí mua cùng ngày dọn vào.",
    "Món nào chủ nhà đã có sẵn. Xin danh sách trước."
  ] };

/* ---------- 3. Blog ----------
   { title: "Tên bài", desc: "1 câu tóm tắt", kind: "Review" | "Hướng dẫn"…, date: "23/12/2026",
     url: "link bài", cover: "tên file trong assets/img hoặc URL",
     video: "link YouTube hoặc TikTok (link đầy đủ, không dùng link rút gọn vm.tiktok.com)",
     channel: "tên kênh của video",
     pinned: true }   ← ghim lên đầu (tối đa 3 bài), có nhãn PINNED_LABEL
   Trang chủ hiện bài ghim trước, rồi tới 3 bài mới nhất.
   Bài viết trong thư mục bai-viet được scripts/tao-blog.mjs tự thêm vào đây.
   Sửa danh sách này xong thì chạy lại: node scripts/tao-blog.mjs      */
const PINNED_LABEL = "Đọc nhiều";   /* đổi chữ trên bài ghim ở đây */
const BLOG_PAGE = "blog.html";   /* link của chữ "Xem tất cả" */
const BLOG = [
  { title: "Hoàn tiền mua sắm là gì? Tiền ở đâu ra?",
    desc: "Hoàn tiền mua sắm là gì, có lừa đảo không, một đơn trên Shopee, Lazada, TikTok Shop được khoảng bao nhiêu và lúc nào thì mất.",
    kind: "Hiểu hoàn tiền",
    date: "23/12/2026",
    url: "blog/hoan-tien-mua-sam-la-gi.html",
    cover: "bia-hoan-tien" },
  { title: "Mua gì biếu bố mẹ ngày Tết cho khỏi bị cất tủ?",
    desc: "Quà Tết biếu bố mẹ: khi nào nên biếu tiền, khi nào nên mua đồ, bốn món dưới 400.000₫ bố mẹ có thể dùng thật. Kèm hạn đặt hàng trước Tết 2027.",
    kind: "Mua theo nhu cầu",
    date: "23/12/2026",
    url: "blog/qua-tet-bieu-bo-me.html",
    cover: "cat-bieu-bo-me" },
  { title: "Ấm siêu tốc mới mua về, bạn nên làm gì trước khi uống?",
    desc: "Ấm mới nên đun rồi đổ mấy lần, khử mùi nhựa bằng gì, và bạn tẩy cặn trắng dưới đáy ấm bằng giấm hay axit citric với lượng bao nhiêu.",
    kind: "Dùng cho đúng",
    date: "23/12/2026",
    url: "blog/am-sieu-toc-moi-mua.html",
    cover: "bia-am" },
  { title: "Bình giữ nhiệt bị hôi, bạn rửa chỗ nào mới hết?",
    desc: "Bình giữ nhiệt thường hôi ở vòng cao su trên nắp. Bài chỉ bạn cách tháo rửa bằng baking soda, thứ không được đổ vào bình, và cách thử bình còn giữ nhiệt không.",
    kind: "Dùng và giữ đồ",
    date: "23/12/2026",
    url: "blog/binh-giu-nhiet-bi-hoi.html",
    cover: "bia-binh-hoi" },
  { title: "Bạn nên bôi kem chống nắng bao nhiêu là đủ cho mặt?",
    desc: "Cách đo lượng kem bằng hai ngón tay, nên bôi trước khi ra nắng bao nhiêu phút, bao lâu bôi lại một lần, và làm sao khi bạn đang trang điểm.",
    kind: "Chăm da",
    date: "23/12/2026",
    url: "blog/boi-kem-chong-nang-bao-nhieu-la-du.html",
    cover: "bia-chong-nang" },
  { title: "Cách nhận biết shop lừa đảo trước khi bạn bấm đặt hàng",
    desc: "Trong năm phút, bạn có thể kiểm tra một shop lạ qua giá, đánh giá và cách họ đòi tiền. Bài cũng chỉ việc cần làm nếu đã lỡ chuyển khoản.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/cach-nhan-biet-shop-lua-dao.html",
    cover: "bia-shop-la" },
  { title: "Da bị rát khi skincare, bạn nên ngưng món nào trước?",
    desc: "Da châm chích bao lâu thì vẫn bình thường, khi nào bạn phải rửa ra, nên giữ lại món gì, và thử kem mới thế nào để không bị rát lần nữa.",
    kind: "Chăm da",
    date: "23/12/2026",
    url: "blog/da-bi-rat-khi-skincare.html",
    cover: "bia-da-rat" },
  { title: "Đặt cọc phòng trọ: bạn cần ghi gì để sau này lấy lại được?",
    desc: "Nên cọc bao nhiêu, khi nào bạn mất cọc, và khi nào chủ nhà phải trả gấp đôi. Bài có mẫu giấy đặt cọc ngắn để bạn chép lại.",
    kind: "Ở trọ",
    date: "23/12/2026",
    url: "blog/dat-coc-phong-tro.html",
    cover: "bia-dat-coc" },
  { title: "Đi Đà Lạt cần mang theo những gì cho 3 ngày?",
    desc: "Đồ cần xếp cho 3 ngày 2 đêm ở Đà Lạt, mỗi mùa lạnh cỡ nào, ban đêm mặc áo gì, và những món mà bạn hay mang dư.",
    kind: "Du lịch",
    date: "23/12/2026",
    url: "blog/di-da-lat-can-mang-gi.html",
    cover: "bia-da-lat" },
  { title: "Giả shipper gọi điện: họ nói gì, và bạn nên trả lời sao?",
    desc: "Kẻ giả shipper hay nói gì, từ đòi chuyển khoản vài chục nghìn tới bảo bạn “huỷ thẻ hội viên”, nên trả lời ra sao và làm gì nếu đã lỡ chuyển tiền.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/gia-shipper-goi-dien.html",
    cover: "bia-gia-shipper" },
  { title: "Hạn sử dụng mỹ phẩm sau khi mở nắp, bạn đọc ở đâu?",
    desc: "Ký hiệu 6M, 12M trên hũ kem nghĩa là gì, hai hạn khác nhau thì bạn theo hạn nào, và khi nào nên bỏ mascara hay kem chống nắng.",
    kind: "Chăm da",
    date: "23/12/2026",
    url: "blog/han-su-dung-my-pham.html",
    cover: "bia-han-dung" },
  { title: "Inox 304 và 316 loại nào tốt hơn, bạn có cần trả thêm tiền không?",
    desc: "Hai loại inox khác nhau ở đâu, loại nào giữ nhiệt lâu hơn, và vì sao thử bằng nam châm hay bị sai. Nếu bạn chỉ đựng nước, trà, cà phê thì 304 là đủ.",
    kind: "Chọn cỡ, chọn loại",
    date: "23/12/2026",
    url: "blog/inox-304-va-316.html",
    cover: "vp-binh-nuoc" },
  { title: "Bạn không đặt hàng mà shipper vẫn giao, phải làm sao?",
    desc: "Cách kiểm tra đơn lạ trong một phút trên Shopee, TikTok Shop, Lazada, bạn nên làm gì khi người nhà lỡ trả tiền, và vì sao đừng quét mã QR trong hộp.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/khong-dat-hang-nhung-van-giao.html",
    cover: "bia-don-la" },
  { title: "Bạn có được kiểm tra hàng trước khi nhận không?",
    desc: "Đơn Shopee có nhãn thì bạn được đồng kiểm, còn TikTok Shop thì chưa chắc. Bài chỉ bạn được mở gì, không được đụng gì, và làm sao khi shipper không cho mở.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/kiem-tra-hang-truoc-khi-nhan.html",
    cover: "bia-dong-kiem" },
  { title: "Mua hàng quốc tế Shopee: CCCD, thuế, bao lâu tới?",
    desc: "Vì sao Shopee cần số CCCD của bạn, đơn dưới 1 triệu có mất thuế không, phải chờ bao lâu và trả hàng thế nào. Bài được cập nhật vào tháng 12/2026.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/mua-hang-quoc-te-shopee.html",
    cover: "bia-quoc-te" },
  { title: "Ổ cắm điện bị nóng, bạn nên rút ra liền hay kệ?",
    desc: "Vì sao ổ cắm nhà bạn bị nóng, ổ 10A 250V chịu được bao nhiêu W, món nào không nên cắm chung, và khi nào phải thay ổ mới.",
    kind: "Dùng và giữ đồ",
    date: "23/12/2026",
    url: "blog/o-cam-dien-bi-nong.html",
    cover: "bia-o-cam" },
  { title: "Bạn ở trọ cần mua những gì? Mua theo thứ tự này cho đỡ tốn",
    desc: "Đồ cần mua cho đêm đầu, tuần đầu và sau một tháng ở trọ. Bài chỉ món nào bạn xin được ở nhà, món nào khoan mua, và ba câu cần hỏi chủ trọ trước.",
    kind: "Ở trọ",
    date: "23/12/2026",
    url: "blog/o-tro-can-mua-nhung-gi.html",
    cover: "cat-sinh-vien" },
  { title: "Quà 8/3 cho mẹ, cho vợ, cho người yêu: bạn chọn sao?",
    desc: "Chọn quà 8/3 theo điều người ta hay nói, từ mức không tốn tiền tới vài trăm nghìn. Bài có lịch đặt online để quà của bạn tới kịp ngày.",
    kind: "Chọn đồ",
    date: "23/12/2026",
    url: "blog/qua-8-3-cho-me.html",
    cover: "bia-qua-8-3" },
  { title: "Cách quay video mở hàng để bạn còn đòi được tiền",
    desc: "Nên quay video mở hàng từ lúc nào, cần quay rõ những gì, và giữ video bao lâu. Bài có thứ tự sáu cảnh để bạn tự quay một mình bằng điện thoại.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/quay-video-mo-hang.html",
    cover: "bia-quay-video" },
  { title: "Thứ tự skincare buổi sáng và buổi tối cho đỡ rối",
    desc: "Nên bôi gì trước và bôi gì sau, buổi sáng khác buổi tối ở chỗ nào, và da dầu mụn thì bỏ được bước nào. Bài có hình để bạn chụp lại dán lên gương.",
    kind: "Chăm da",
    date: "23/12/2026",
    url: "blog/thu-tu-skincare-sang-toi.html",
    cover: "bia-thu-tu" },
  { title: "Tiền điện phòng trọ tính sao cho đúng? Giá từ tháng 11/2026",
    desc: "Chủ trọ được thu tối đa bao nhiêu, phòng hai người dùng 120 số tốn khoảng bao nhiêu tiền, và nên nói sao khi bạn đang bị thu 4.000₫ một số.",
    kind: "Ở trọ",
    date: "23/12/2026",
    url: "blog/tien-dien-phong-tro-tinh-sao.html",
    cover: "bia-tien-dien" },
  { title: "Vali xách tay bao nhiêu inch thì được mang lên máy bay?",
    desc: "Vali 20 inch có xách tay được không, 24 inch thì sao, và vé 7kg còn lại bao nhiêu ký cho đồ của bạn. Bài có bảng cân nặng của 4 hãng bay trong nước.",
    kind: "Chọn cỡ, chọn loại",
    date: "23/12/2026",
    url: "blog/vali-xach-tay-bao-nhieu-inch.html",
    cover: "dl-vali" },
  { title: "Cách không mua sắm linh tinh: bạn để giỏ hàng hai ngày rồi hãy mua",
    desc: "Bạn hay mua xong rồi tiếc? Cách để giỏ hàng 48 giờ, ba câu nên tự hỏi trước khi trả tiền, và những lúc nào thì mua luôn chứ không cần chờ.",
    kind: "Mua khôn",
    date: "23/12/2026",
    url: "blog/cach-bot-mua-sam-linh-tinh.html",
    cover: "bia-gio-hang" },
  { title: "Cách giặt cọ trang điểm tại nhà: bạn dùng gì để không hư lông cọ?",
    desc: "Giặt cọ trang điểm bằng dầu gội được không, bao lâu giặt một lần, phơi thế nào cho khỏi rụng lông, và khi nào thì bạn nên thay cọ mới.",
    kind: "Chăm da",
    date: "23/12/2026",
    url: "blog/cach-giat-co-trang-diem.html",
    cover: "bia-giat-co" },
  { title: "Cách nhận biết đánh giá ảo trên Shopee trong một phút",
    desc: "Bạn đọc đánh giá trên Shopee theo thứ tự nào, dấu hiệu nào cho thấy đánh giá bị mua, và vì sao ảnh thật chưa chắc đã là lời khen thật.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/cach-nhan-biet-danh-gia-ao-tren-shopee.html",
    cover: "bia-danh-gia" },
  { title: "Giặt đồ sơ sinh lần đầu: bạn giặt khăn xô và quần áo bé thế nào?",
    desc: "Đồ sơ sinh mới mua có cần giặt không, giặt máy được không, dùng nước giặt nào, có nên cho nước xả, và vì sao khăn xô nên tránh nước xả.",
    kind: "Dùng và giữ đồ",
    date: "23/12/2026",
    url: "blog/giat-do-so-sinh-lan-dau.html",
    cover: "bia-do-so-sinh" },
  { title: "Tư thế ngồi làm việc máy tính đúng: bạn kê màn hình và đèn ra sao?",
    desc: "Chiều nào cũng mỏi cổ? Màn hình nên cách mắt bao nhiêu, cao tới đâu, laptop thì kê thế nào và đèn bàn đặt bên nào. Bạn kê lại trong 10 phút.",
    kind: "Dùng và giữ đồ",
    date: "23/12/2026",
    url: "blog/ke-man-hinh-den-ban.html",
    cover: "bia-ke-man-hinh" },
  { title: "Bạn nên chọn kích thước đồng hồ treo tường bao nhiêu cho phòng khách?",
    desc: "Đồng hồ treo tường 20cm có nhỏ quá không, bạn ngồi cách tường 3m thì cần cỡ nào, và treo cao bao nhiêu cho dễ nhìn. Có bảng chọn theo khoảng cách.",
    kind: "Chọn cỡ, chọn loại",
    date: "23/12/2026",
    url: "blog/kich-thuoc-dong-ho-treo-tuong.html",
    cover: "bia-dong-ho" },
  { title: "Lịch sale 2027 của Shopee, Lazada, TikTok Shop: bạn nên chờ đợt nào?",
    desc: "Các ngày sale lớn trong năm 2027 kèm thứ trong tuần, món nào nên chờ, món nào bạn mua luôn, và cách biết giá sale có rẻ thật hay không.",
    kind: "Mua khôn",
    date: "23/12/2026",
    url: "blog/lich-sale-2027.html",
    cover: "bia-lich-sale" },
  { title: "Trà gừng đường nâu An Nhiên có gì, bạn uống mỗi ngày được không?",
    desc: "Trong gói trà gừng đường nâu An Nhiên có những gì, đường nhiều hay ít, uống lúc nào thì hợp và những ai nên hỏi bác sĩ trước khi uống.",
    kind: "Dùng và giữ đồ",
    date: "23/12/2026",
    url: "blog/tra-gung-duong-nau.html",
    cover: "bia-tra-gung" },
  { title: "Bạn trả hàng Lazada như thế nào, và bao lâu thì nhận được tiền?",
    desc: "Các bước trả hàng trên Lazada, vì sao hàng bể phải báo trong 24 giờ, bạn có mấy ngày để gửi trả, tiền về trong bao lâu và làm gì khi shop từ chối.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/tra-hang-lazada.html",
    cover: "bia-tra-lazada" },
  { title: "Bạn nên mua vali khoá sập hay khoá kéo?",
    desc: "Vali khung nhôm khoá sập nặng hơn khoá kéo bao nhiêu ký, loại nào chắc hơn, loại nào dễ sửa, và bạn hay đi kiểu nào thì nên chọn loại nào.",
    kind: "Chọn cỡ, chọn loại",
    date: "23/12/2026",
    url: "blog/vali-khoa-sap-hay-khoa-keo.html",
    cover: "bia-vali-khoa" },
  { title: "Bánh chưng để được bao lâu, và bạn cất ở đâu cho khỏi mốc?",
    desc: "Bánh chưng để ngoài, trong ngăn mát và ngăn đá được mấy ngày, bánh mốc một góc có ăn được không, và cách hâm lại để bánh mềm như lúc mới luộc.",
    kind: "Dùng cho đúng",
    date: "23/12/2026",
    url: "blog/banh-chung-de-duoc-bao-lau.html",
    cover: "bia-banh-chung" },
  { title: "Bị lừa chuyển khoản, bạn phải làm gì ngay bây giờ?",
    desc: "Lỡ chuyển tiền cho kẻ lừa đảo thì bạn gọi ngân hàng trước, giữ bằng chứng, rồi báo công an phường, xã. Các bước theo thứ tự, và cách tránh bị lừa lần hai.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/bi-lua-chuyen-khoan-phai-lam-sao.html",
    cover: "bia-bi-lua" },
  { title: "Trả hàng Shopee thế nào, và bao lâu thì bạn nhận được tiền?",
    desc: "Bạn có 15 ngày để trả hàng Shopee kể từ lúc giao thành công. Các bước bấm trong app, tiền về đâu, mất mấy ngày, và đổi ý thì có trả được không.",
    kind: "Mua online an toàn",
    date: "23/12/2026",
    url: "blog/cach-tra-hang-hoan-tien-shopee.html",
    cover: "bia-tra-shopee" },
  { title: "Đồ đi sinh cho mẹ và bé gồm những gì, bạn soạn khi nào?",
    desc: "Danh sách đồ đi sinh cho mẹ, cho bé và cho người đi cùng, kèm số lượng vừa đủ. Bạn nên soạn từ tuần 36 và hỏi bệnh viện phát sẵn món gì trước khi mua.",
    kind: "Chọn đồ",
    date: "23/12/2026",
    url: "blog/do-di-sinh-cho-me-va-be.html",
    cover: "bia-do-di-sinh" },
  { title: "Máy lạnh 1HP cho phòng bao nhiêu m2, khi nào bạn cần 1,5HP?",
    desc: "Máy lạnh 1HP hợp với phòng tới 15m², 1,5HP cho phòng 15 tới 20m². Cách tính nhanh cho phòng có gác, trần cao, hoặc phòng của bạn bị nắng chiều.",
    kind: "Chọn cỡ, chọn loại",
    date: "23/12/2026",
    url: "blog/may-lanh-1hp-cho-phong-bao-nhieu-m2.html",
    cover: "bia-may-lanh" },
  { title: "Mua trước trả sau là sao, và bạn mất thêm bao nhiêu tiền?",
    desc: "Mua trước trả sau có thật là 0% không, phí hằng tháng và phí trễ hạn của SPayLater, Ví Trả Sau MoMo là bao nhiêu, khi nào bạn nên dùng, khi nào nên thôi.",
    kind: "Mua khôn",
    date: "23/12/2026",
    url: "blog/mua-truoc-tra-sau-la-gi.html",
    cover: "bia-tra-sau" },
  { title: "Nồi chiên không dầu bao nhiêu lít thì vừa cho nhà bạn?",
    desc: "Nhà 2 người, 4 người hay 6 người nên chọn nồi chiên không dầu mấy lít, muốn nướng gà nguyên con cần cỡ nào, và bạn cần đo gì trước khi mua.",
    kind: "Chọn cỡ, chọn loại",
    date: "23/12/2026",
    url: "blog/noi-chien-khong-dau-bao-nhieu-lit.html",
    cover: "bia-noi-chien" },
  { title: "Nồi cơm điện bao nhiêu lít thì vừa cho nhà bạn?",
    desc: "Nồi cơm điện 1 lít, 1,2 lít hay 1,8 lít nấu được bao nhiêu gạo, hợp với nhà mấy người, và cách tự tính cỡ nồi từ số chén cơm nhà bạn ăn.",
    kind: "Chọn cỡ, chọn loại",
    date: "23/12/2026",
    url: "blog/noi-com-dien-bao-nhieu-lit.html",
    cover: "bia-noi-com" },
  { title: "Nhà bị nồm ẩm, bạn bật điều hoà chế độ nào và nên tránh gì?",
    desc: "Trời nồm thì bạn đóng kín cửa, bật chế độ Dry và lau bằng khăn khô. Vì sao không nên mở cửa hay bật quạt, nồm kéo dài tới tháng mấy, giữ đồ sao khỏi mốc.",
    kind: "Dùng và giữ đồ",
    date: "23/12/2026",
    url: "blog/nom-am-nen-lam-gi.html",
    cover: "bia-nom-am" },
  { title: "Sạc dự phòng đi máy bay được không, và bạn phải để ở đâu?",
    desc: "Mỗi khách được mang tối đa 2 sạc dự phòng, để trong hành lý xách tay. Cách đổi mAh sang Wh để biết cục sạc của bạn có vượt mức hay không.",
    kind: "Du lịch",
    date: "23/12/2026",
    url: "blog/sac-du-phong-di-may-bay.html",
    cover: "bia-sac-du-phong" },
  { title: "Trip.com có uy tín không? Cách đặt vé máy bay, khách sạn cho người mới",
    desc: "Đặt vé, đặt phòng từng bước, mẹo đặt rẻ, cách huỷ và hoàn tiền.",
    kind: "Hướng dẫn",
    date: "22/12/2026",
    url: "huong-dan-dat-trip-com.html",
    cover: "dl-vali" }
];
