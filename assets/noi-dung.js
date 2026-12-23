/* =========================================================
   VUN VÉN — TUYỂN DỤNG, VUN VÉN NHÀ, BLOG  (chỉ cần sửa file này)
   Danh sách để trống [] thì trang chủ tự hiện dòng "Chưa có…".
   Tin mới nhất để trên cùng.
   ========================================================= */

/* true = trang chủ hiện lại các mục cũ (Giá tốt, Mua theo nhu cầu, Chỉ mua cái cần, Được tin dùng, Mẹo ngắn) */
const SHOW_OLD_HOME = false;

/* ---------- 1. Kiếm thêm thu nhập (tin tuyển dụng) ----------
   { title: "Tên việc", pay: "Mức trả", place: "Nơi làm", time: "Giờ làm",
     desc: "Mô tả 1–2 câu", photo: "tên file trong assets/img hoặc URL", date: "23/12/2026", link: "link ứng tuyển" }
   Chỉ bắt buộc title và link. Hết tuyển thì xoá dòng đó.
   mau: true = tin mẫu, có nhãn "Tin mẫu", không có nút liên hệ. Có tin thật là tin mẫu tự ẩn. */
const JOBS = [
  { mau: true, photo: "assets/img/mau/dong-goi.svg", title: "Phụ đóng gói hàng theo giờ", pay: "30.000₫/giờ", place: "Phường A, thành phố B", time: "Ca tối, 18:00 đến 21:00",
    desc: "Xếp hàng vào hộp, dán nhãn. Không cần kinh nghiệm." }
];

/* ---------- 2. Vun vén nhà ----------
   Tin cho thuê (dán vào trong HOMES = [ ... ], ngăn nhau bằng dấu phẩy):
   { loai: "thue", tieu_de: "", gia_thang: "", dien_tich_m2: "", phuong_xa: "", tinh_thanh: "",
     gia_dien: "", gia_nuoc: "", phi_khac: "", tien_coc: "", anh: ["ảnh 1", "ảnh 2"] (tên file trong assets/img hoặc URL, ảnh đầu là ảnh chính),
     ngay_dang: "23/12/2026", ngay_het_han: "23/01/2027", lien_he: "số điện thoại hoặc link", vai_tro_nguoi_dang: "Chủ nhà" }
   Nên có thêm: gac, ve_sinh_rieng, gio_giac, cho_de_xe, nau_an, thu_cung, noi_that, ngay_vao_o, thoat_nan

   Tin bán:
   { loai: "ban", tieu_de: "", gia_ban: "", gia_moi_m2: "", dien_tich_theo_so_m2: "", phuong_xa: "", tinh_thanh: "",
     giay_to: "", dang_the_chap: "", kieu_dung_ten: "", anh: [""], ngay_dang: "", ngay_het_han: "", lien_he: "", vai_tro_nguoi_dang: "" }
   Nên có thêm: dien_tich_thuc_te_m2, ai_chiu_thue_phi, quy_hoach, duong_vao, so_phong_ngu, so_tang

   Ô bắt buộc bỏ trống thì trang ghi "Chưa ghi". Qua ngay_het_han thì tin tự ẩn.
   mau: true = tin mẫu, tự ẩn khi có tin thật.
   Nhà đã cho thuê hoặc đã bán: thêm  xong: true                                      */
const HOMES = [
  { mau: true, loai: "thue", tieu_de: "Phòng trọ có gác, vệ sinh riêng", gia_thang: "3.000.000₫/tháng", dien_tich_m2: "20", phuong_xa: "Phường A", tinh_thanh: "thành phố B",
    gia_dien: "3.500₫/kWh", gia_nuoc: "100.000₫/người", phi_khac: "Wifi, rác 100.000₫/tháng", tien_coc: "1 tháng",
    gac: true, ve_sinh_rieng: true, gio_giac: "Tự do", cho_de_xe: "Có, miễn phí", nau_an: true,
    anh: ["assets/img/mau/phong.svg", "assets/img/mau/bep.svg", "assets/img/mau/ve-sinh.svg"],
    ngay_dang: "Ngày đăng tin", ngay_het_han: "Ngày tin tự ẩn", vai_tro_nguoi_dang: "Chủ nhà" }
];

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
    desc: "Vì sao mua hàng qua link lại được trả lại tiền, một đơn được khoảng bao nhiêu, phải chờ gì và lúc nào thì mất.",
    kind: "Hiểu hoàn tiền",
    date: "23/12/2026",
    url: "blog/hoan-tien-mua-sam-la-gi.html",
    cover: "hero-1" },
  { title: "Quà Tết biếu bố mẹ nên mua gì cho khỏi bị cất tủ?",
    desc: "Khi nào nên biếu tiền, khi nào nên mua đồ, và bốn món dưới 400.000₫ bố mẹ có thể dùng thật. Kèm hạn đặt hàng trước Tết 2027.",
    kind: "Mua theo nhu cầu",
    date: "23/12/2026",
    url: "blog/qua-tet-bieu-bo-me.html",
    cover: "cat-bieu-bo-me" },
  { title: "Trip.com có uy tín không? Cách đặt vé máy bay, khách sạn cho người mới",
    desc: "Đặt vé, đặt phòng từng bước, mẹo đặt rẻ, cách huỷ và hoàn tiền.",
    kind: "Hướng dẫn",
    date: "22/12/2026",
    url: "huong-dan-dat-trip-com.html",
    cover: "dl-vali" }
];
