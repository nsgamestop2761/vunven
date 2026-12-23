/* =========================================================
   VUN VÉN — DỮ LIỆU SẢN PHẨM  (chỉ cần sửa file này)
   ---------------------------------------------------------
   Mỗi sản phẩm:
   - img        : tên file ảnh trong assets/img (hoặc dán URL ảnh từ sàn)
   - photo      : ảnh THẬT của món (tên file trong assets/img hoặc URL). Có `photo` thì hết chữ "Ảnh minh hoạ"
   - noPhoto    : true nếu ảnh minh hoạ đang có dễ gây hiểu lầm → hiện khung "Chưa có ảnh thật"
   - range      : true nếu món có nhiều mức giá theo phân loại → giá hiện là "Từ …"
   - outOfStock : true nếu shop đang hết hàng
   - noCashback : true nếu món không có hoa hồng nên không hoàn tiền được
   - prices     : GIÁ TỪNG SÀN (VNĐ) để so giá, vd { shopee: 1290000, lazada: 1350000 }.
                  Trang tự tìm sàn rẻ nhất. Nhớ cập nhật PRICE_UPDATED bên dưới mỗi lần sửa giá.
   - notes      : (tuỳ chọn) ghi chú từng sàn, vd { shopee: "Voucher giảm 50k" }
   - oldPrice   : giá gốc để hiện % giảm (bỏ trống nếu không giảm)
   - rating     : điểm sao            - reviews : số lượt đánh giá trên sàn   (số mẫu — thay bằng số thật)
   - sold       : số đã bán (lấy thật từ sàn) — có `sold` thì trang hiện "đã bán" thay cho sao/đánh giá
   - badge      : "Bán chạy" | "Đáng tiền" | "" ...
   - freeship   : true nếu shop có freeship
   - link       : link affiliate từng sàn. Để "" thì sàn đó tự ẩn.
   - review     : id bài review trong REVIEWS (nếu có)
   Mỗi nhóm có `skip`: những món KHÔNG cần mua / có cách rẻ hơn (hiện ở trang danh mục).
   Thứ tự các nhóm: sửa PERSONA_ORDER ở cuối file.
   ========================================================= */

/* Ngày bạn kiểm tra giá lần cuối — hiện trong bảng so giá */
const PRICE_UPDATED = "13/11/2026";

const SHOPS = {
  shopee: { name: "Shopee" },
  lazada: { name: "Lazada" },
  tiktok: { name: "TikTok Shop" }
};

const PERSONAS = [
  {
    id: "me-bim", name: "Mẹ bỉm sữa", short: "Mẹ & bé", img: "cat-me-bim",
    desc: "Giai đoạn 0–12 tháng là lúc mẹ thiếu ngủ nhất. Ưu tiên đồ giúp rảnh tay, an toàn cho bé và dễ vệ sinh.",
    needs: ["Rảnh tay", "An toàn cho bé", "Dễ vệ sinh"],
    skip: ["Máy hâm sữa riêng — một ca nước ấm 40°C làm tốt y như vậy.", "Giày tập đi cho bé dưới 12 tháng — bé chưa cần, để chân trần còn tốt hơn.", "Quần áo sơ sinh size 0–3 tháng quá 5 bộ — bé lớn rất nhanh, xin lại đồ cũ cũng được."],
    products: [
      { id: "may-hut-sua", name: "Máy hút sữa điện đôi EMOON, phễu silicon", img: "mb-may-hut-sua", photo: "assets/img/sp/may-hut-sua.jpg", range: true, prices: { tiktok: 1198999 }, sold: 21279, badge: "Bán chạy", freeship: false, review: "may-hut-sua",
        why: "Hút hai bên cùng lúc nên nhanh hơn máy đơn. Xem kỹ size phễu trước khi đặt.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "body-gau", name: "Body lông nhung liền mũ cho bé", img: "mb-body-gau", photo: "assets/img/sp/body-gau.jpg", range: true, prices: { tiktok: 137409 }, sold: 214648, badge: "Bán chạy", freeship: false,
        why: "Liền thân, có mũ, giữ ấm cho bé ngày lạnh. Xem kỹ bảng size theo cân nặng.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "chan-u", name: "Khăn xô muslin 4 lớp làm ủ cho bé", img: "mb-chan-u", photo: "assets/img/sp/chan-u.jpg", prices: { tiktok: 164640 }, sold: 78460, badge: "", freeship: false,
        why: "Khăn xô muslin 4 lớp mềm, thấm hút — vừa làm khăn tắm vừa quấn ủ bé, một món dùng hai việc.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "do-choi", name: "Combo 10 đồ chơi xếp gỗ cho bé", img: "mb-do-choi", photo: "assets/img/sp/do-choi.jpg", range: true, prices: { tiktok: 133999 }, sold: 108006, badge: "Đáng tiền", freeship: false,
        why: "Bộ 10 món đồ chơi xếp gỗ giúp bé luyện tay, nhận biết hình khối màu sắc — gỗ bền, chơi được nhiều năm.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "kem-ran", name: "Kem rạn da mẹ bầu LOVIN'SKIN Mama", img: "mb-kem-ran", photo: "assets/img/sp/kem-ran.jpg", range: true, prices: { tiktok: 210448 }, sold: 214096, badge: "", freeship: false,
        why: "Kem dành cho da dễ rạn khi mang thai. Đang bầu thì hỏi bác sĩ trước khi dùng.", link: { shopee: "", lazada: "", tiktok: "#" } }
    ]
  },
  {
    id: "khoi-nghiep", name: "Dân khởi nghiệp", short: "Khởi nghiệp", img: "cat-khoi-nghiep",
    desc: "Founder ngồi máy 12 tiếng, họp liên tục, gặp khách bất chợt. Đầu tư vào sức khoẻ và năng suất là khoản đầu tư sinh lời.",
    needs: ["Năng suất", "Chuyên nghiệp", "Bền bỉ"],
    skip: ["Văn phòng riêng ngay từ đầu — coworking hoặc làm ở nhà đến khi có đội.", "Phần mềm trả phí theo năm — dùng bản miễn phí đến khi thật sự thiếu tính năng.", "Màn hình thứ ba — hai màn hình là đủ cho phần lớn công việc."],
    products: [
      { id: "ghe-cong-thai-hoc", name: "Ghế công thái học lưới, tựa đầu & tay vịn 4D", img: "kn-ghe", prices: { shopee: 3490000, lazada: 3559000 }, rating: 4.8, reviews: 1532, badge: "Đáng tiền", freeship: true, review: "ghe-cong-thai-hoc",
        notes: { lazada: "Có trả góp 0% qua thẻ tín dụng" },
        why: "Tựa thắt lưng chỉnh được, đỡ cột sống — ngồi 10 tiếng vẫn tỉnh táo.", link: { shopee: "#", lazada: "#", tiktok: "" } },
      { id: "man-hinh", name: "Màn hình Xiaomi A27i 27 inch IPS", img: "kn-man-hinh", photo: "assets/img/sp/man-hinh.jpg", range: true, prices: { tiktok: 2415300 }, sold: 7638, badge: "", freeship: false,
        why: "Màn hình 27 inch tấm nền IPS, mở cùng lúc nhiều cửa sổ làm việc — giá dễ chịu so với màn cùng cỡ.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "gia-laptop", name: "Giá đỡ laptop gập gọn", img: "kn-gia-laptop", photo: "assets/img/sp/gia-laptop.jpg", range: true, prices: { tiktok: 74200 }, sold: 57204, badge: "Bán chạy", freeship: false,
        why: "Nâng màn hình laptop ngang tầm mắt, đỡ gù cổ. Gập gọn bỏ balo mang đi cà phê.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "so-tay", name: "Sổ kế hoạch ngày 5 phút", img: "kn-so-tay", photo: "assets/img/sp/so-tay.jpg", prices: { tiktok: 54900 }, sold: 7000, badge: "", freeship: false,
        why: "Mỗi sáng 5 phút lên kế hoạch ngày: việc chính, việc phụ, điều biết ơn — gọn và dễ duy trì.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "sach", name: "Combo sách khởi nghiệp: Zero to One, Khởi nghiệp tinh gọn…", img: "kn-sach", prices: { shopee: 449000, lazada: 420000, tiktok: 449000 }, oldPrice: 560000, rating: 4.9, reviews: 2045, badge: "Kinh điển", freeship: true,
        why: "Gối đầu giường của founder: thử nghiệm nhanh, học từ khách hàng, đỡ đốt tiền.", link: { shopee: "#", lazada: "#", tiktok: "#" } }
    ]
  },
  {
    id: "van-phong", name: "Dân văn phòng", short: "Văn phòng", img: "cat-van-phong",
    desc: "Đau vai gáy, khô mắt, quên uống nước là 'bệnh nghề nghiệp' của dân công sở. Vài món nhỏ trên bàn đổi lại cả ngày dễ chịu.",
    needs: ["Đỡ mỏi", "Gọn bàn", "Giá mềm"],
    skip: ["Ghế gaming trông 'xịn' — ghế công thái học lưới cùng giá ngồi tốt hơn.", "Bình nước 'thông minh' có màn hình — bình có vạch chia đã đủ nhắc uống nước.", "Đồ trang trí bàn làm việc theo trend — một chậu cây nhỏ là đủ xinh."],
    products: [
      { id: "massage", name: "Máy massage cổ vai gáy hồng ngoại", img: "vp-massage", photo: "assets/img/sp/massage.jpg", prices: { tiktok: 399000 }, sold: 72186, badge: "Bán chạy", freeship: false,
        why: "Massage cổ vai gáy có đèn hồng ngoại, dùng lúc nghỉ trưa cho đỡ mỏi.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "den-ban", name: "Đèn bàn LED chống cận Tao1501", img: "vp-den-ban", photo: "assets/img/sp/den-ban.jpg", range: true, prices: { tiktok: 189000 }, sold: 39624, badge: "", freeship: false,
        why: "Đèn LED chống cận, thân thép sơn tĩnh điện, ánh sáng dịu — làm việc tối không mỏi mắt.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "binh-nuoc", name: "Ly giữ nhiệt Candy inox 316", img: "vp-binh-nuoc", photo: "assets/img/sp/binh-nuoc.jpg", range: true, prices: { tiktok: 168499 }, sold: 455628, badge: "Bán chạy", freeship: false,
        why: "Ly giữ nhiệt inox 316 an toàn, giữ lạnh cả ngày — uống đủ nước mà khỏi mua nước đóng chai.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "coc-su", name: "Lu gốm uống nước tráng men", img: "vp-coc-su", photo: "assets/img/sp/coc-su.jpg", range: true, prices: { tiktok: 27500 }, sold: 116381, badge: "", freeship: false,
        why: "Lu gốm nhỏ tráng men cả trong lẫn ngoài, dễ rửa, nhiều màu.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "ban-phim", name: "Bàn phím không dây mỏng, kết nối 3 thiết bị", img: "vp-ban-phim", prices: { shopee: 549000, lazada: 599000 }, rating: 4.5, reviews: 1460, badge: "", freeship: true,
        why: "Gõ êm, ít tiếng ồn, chuyển nhanh giữa laptop – máy tính bảng – điện thoại.", link: { shopee: "#", lazada: "#", tiktok: "" } }
    ]
  },
  {
    id: "sinh-vien", name: "Sinh viên / Gen Z", short: "Sinh viên", img: "cat-sinh-vien",
    desc: "Ở trọ, học online, đi làm thêm — đồ cần đa năng, bền và giá dễ thở. Gần như toàn món dưới 800k.",
    needs: ["Giá sinh viên", "Đa năng", "Phòng trọ nhỏ"],
    skip: ["Tai nghe flagship 5–6 triệu — bản tầm trung dưới 1 triệu đủ cho học và nghe nhạc.", "Bàn ghế mới cho phòng trọ ngắn hạn — mua lại đồ thanh lý của khoá trên.", "Sạc dự phòng trên 20.000mAh — nặng, mang lên máy bay còn bị hạn chế."],
    products: [
      { id: "tai-nghe-anc", name: "Tai nghe Bluetooth TRANYOO M02 giảm ồn", img: "sv-tai-nghe", photo: "assets/img/sp/tai-nghe-anc.jpg", prices: { tiktok: 308999 }, sold: 203054, badge: "Bán chạy", freeship: false, review: "tai-nghe-anc",
        why: "Bluetooth 6.0, có giảm tiếng ồn và app chống thất lạc — đủ dùng cho học, đi xe buýt với giá dưới 400k.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "noi-mini", name: "Nồi lẩu điện mini 1,8L", img: "sv-noi-mini", photo: "assets/img/sp/noi-mini.jpg", prices: { tiktok: 104999 }, sold: 276174, badge: "", freeship: false,
        why: "Nồi 1,8L vừa cho 1–2 người, nấu mì hay ăn lẩu ở phòng trọ đều được.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "den-hoc", name: "Đèn học LED Monqiqi", img: "sv-den-hoc", photo: "assets/img/sp/den-hoc.jpg", prices: { tiktok: 78400 }, sold: 115206, badge: "", freeship: false,
        why: "Đèn LED để bàn cho góc học tập, giá sinh viên.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "cu-sac", name: "Củ sạc nhanh GaN 65W, 3 cổng, sạc được laptop", img: "sv-cu-sac", prices: { shopee: 429000, lazada: 409000, tiktok: 390000 }, oldPrice: 490000, rating: 4.7, reviews: 3311, badge: "Đáng tiền", freeship: true,
        why: "Một củ sạc cho cả laptop, điện thoại, tai nghe — balo nhẹ hẳn.", link: { shopee: "#", lazada: "#", tiktok: "#" } },
      { id: "balo", name: "Balo DaBag Hanama đựng laptop", img: "sv-balo", photo: "assets/img/sp/balo.jpg", prices: { tiktok: 195020 }, sold: 271157, badge: "", freeship: false,
        why: "Có chỗ đựng laptop, đi học hay đi làm đều hợp. Đo máy trước khi chọn size.", link: { shopee: "", lazada: "", tiktok: "#" } }
    ]
  },
  {
    id: "gymer", name: "Gymer & sống healthy", short: "Thể thao", img: "cat-gymer",
    desc: "Dù mới tập hay đã lên cơ, đo lường được thì mới tiến bộ được. Bộ đồ này giúp bạn tập đều và phục hồi tốt hơn.",
    needs: ["Đo lường", "Tập tại nhà", "Phục hồi"],
    skip: ["Máy chạy bộ khi chưa tập đều — thẻ gym 3 tháng rẻ hơn và biết mình có theo nổi không.", "Thực phẩm bổ sung đắt tiền cho người mới — ăn đủ đạm từ bữa ăn trước đã.", "Đồ tập hàng hiệu — đồ thoáng khí giá vừa phải dùng y như nhau."],
    products: [
      { id: "dong-ho", name: "Vòng đeo tay Xiaomi Smart Band 11", img: "gy-dong-ho", photo: "assets/img/sp/dong-ho.jpg", range: true, prices: { tiktok: 1089999 }, sold: 15945, badge: "Bán chạy", freeship: false,
        why: "Đo nhịp tim, giấc ngủ, bước chân, pin dài — đủ tính năng theo dõi tập luyện với giá chỉ bằng nửa đồng hồ thông minh.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "ta-tay", name: "Tạ ấm bọc mềm 2,5–8kg", img: "gy-ta-tay", photo: "assets/img/sp/ta-tay.jpg", range: true, prices: { tiktok: 121260 }, sold: 25318, badge: "Đáng tiền", freeship: false,
        why: "Tạ ấm bọc mềm nhiều mức 2,5–8kg: tập toàn thân tại nhà, rơi xuống sàn không ồn, không trầy.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "tham-yoga", name: "Thảm yoga TPE TOPBODY", img: "gy-tham-yoga", photo: "assets/img/sp/tham-yoga.jpg", range: true, prices: { tiktok: 118000 }, sold: 101283, badge: "", freeship: false,
        why: "Chất liệu TPE nhẹ hơn cao su, dễ cuộn mang đi lớp.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "binh-lac", name: "Bình lắc thể thao có lò xo", img: "gy-binh-lac", photo: "assets/img/sp/binh-lac.jpg", outOfStock: true, prices: { tiktok: 69000 }, sold: 19451, badge: "", freeship: false,
        why: "Có lò xo đánh tan bột, đỡ vón cục khi pha whey.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "giay", name: "Giày sneaker thể thao Enter Dragon", img: "gy-giay", photo: "assets/img/sp/giay.jpg", range: true, prices: { tiktok: 426999 }, sold: 312197, badge: "", freeship: false,
        why: "Giày sneaker thể thao êm chân, dùng được cả đi tập lẫn đi chơi — một đôi cho hai việc.", link: { shopee: "", lazada: "", tiktok: "#" } }
    ]
  },
  {
    id: "skincare", name: "Tín đồ skincare", short: "Làm đẹp", img: "cat-skincare",
    desc: "Không cần 10 bước — chỉ cần đúng món, đúng thứ tự và kiên trì. Đây là bộ nền móng ai cũng nên có.",
    needs: ["Chống nắng", "Làm sạch", "Dưỡng ẩm"],
    skip: ["Máy rửa mặt đắt tiền — đôi tay và sữa rửa mặt dịu nhẹ là đủ.", "Combo 10 bước theo trend — chống nắng + dưỡng ẩm đều đặn hiệu quả hơn.", "Mỹ phẩm size mini giá cao — tính theo ml thường đắt gấp đôi size thường."],
    products: [
      { id: "chong-nang", name: "Sữa chống nắng Biore UV màng nhung", img: "sk-chong-nang", photo: "assets/img/sp/chong-nang.jpg", prices: { tiktok: 109250 }, sold: 543083, badge: "Bán chạy", freeship: false,
        why: "Chống nắng là bước nên có mỗi ngày. Dạng sữa, dễ tán hơn kem đặc.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "serum", name: "Serum KANS Niacinamide + Vitamin C", img: "sk-serum", photo: "assets/img/sp/serum.jpg", range: true, noCashback: true, prices: { tiktok: 321399 }, sold: 64968, badge: "", freeship: false,
        why: "Kết hợp niacinamide và vitamin C trong một chai. Da nhạy cảm nên thử trước ở vùng nhỏ.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "toner", name: "Toner Sơn Đoòng dưỡng ẩm, làm dịu", img: "sk-toner", photo: "assets/img/sp/toner.jpg", range: true, prices: { tiktok: 69000 }, sold: 261218, badge: "", freeship: false,
        why: "Dưỡng ẩm, làm dịu, dùng ngay sau bước rửa mặt.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "trang-diem", name: "Bộ 14 cọ trang điểm MAANGE kèm túi", img: "sk-trang-diem", photo: "assets/img/sp/trang-diem.jpg", range: true, prices: { tiktok: 65000 }, sold: 258353, badge: "Đáng tiền", freeship: false,
        why: "14 cây cọ đủ nền, phấn, mắt, môi kèm túi đựng — giá chưa bằng một cây cọ hàng hiệu.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "dau-duong", name: "Dầu dưỡng da Body oil Cami", img: "sk-dau-duong", photo: "assets/img/sp/dau-duong.jpg", range: true, prices: { tiktok: 169000 }, sold: 533905, badge: "", freeship: false,
        why: "Dầu dưỡng toàn thân cấp ẩm, giúp da mềm mịn — dùng được cả mặt lẫn body, đỡ phải mua nhiều chai.", link: { shopee: "", lazada: "", tiktok: "#" } }
    ]
  },
  {
    id: "o-rieng", name: "Mới ra ở riêng", short: "Nhà cửa", img: "cat-o-rieng",
    desc: "Lần đầu dọn ra ở riêng, cái gì cũng muốn mua. Đây là những món 'một vốn bốn lời' giúp nhà gọn, ăn ngon, sống khoẻ.",
    needs: ["Tiết kiệm thời gian", "Nấu nhanh", "Nhà sạch"],
    skip: ["Bộ nồi chảo 10 món — ở một mình chỉ cần 1 chảo chống dính và 1 nồi.", "Máy làm sữa hạt, máy làm bánh mì — hay bị bỏ xó, thử dùng ké 1 tháng rồi hẵng mua.", "Đồ trang trí mua theo set — thêm dần theo thời gian vừa đẹp vừa ít phí."],
    products: [
      { id: "robot", name: "Robot hút bụi lau nhà, bản đồ LiDAR, điều khiển qua app", img: "or-robot", prices: { shopee: 3990000, lazada: 4229000 }, rating: 4.7, reviews: 2260, badge: "Đáng tiền", freeship: true,
        why: "Đi làm về là nhà đã sạch. Bản đồ LiDAR giúp robot không sót góc.", link: { shopee: "#", lazada: "#", tiktok: "" } },
      { id: "may-xay", name: "Máy xay thực phẩm cối thủy tinh 3,5L", img: "or-may-xay", photo: "assets/img/sp/may-xay.jpg", prices: { tiktok: 259000 }, sold: 76476, badge: "", freeship: false,
        why: "Cối thủy tinh 3,5L để xay thịt, hành, gia vị. Không phải máy xay sinh tố.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "ca-phe", name: "Máy pha cà phê espresso mini kèm máy xay", img: "or-ca-phe", prices: { shopee: 2490000, lazada: 2539000 }, oldPrice: 2990000, rating: 4.5, reviews: 540, badge: "", freeship: true,
        why: "Tự pha ly latte buổi sáng, sau 3 tháng là hoà vốn tiền cà phê ngoài.", link: { shopee: "#", lazada: "#", tiktok: "" } },
      { id: "bat-su", name: "Bộ 6 chén sứ men mộc phong cách tối giản", img: "or-bat-su", prices: { shopee: 260000, tiktok: 279000 }, rating: 4.8, reviews: 1320, badge: "Bán chạy", freeship: true,
        why: "Men mộc dễ phối, chụp ảnh đồ ăn đẹp. Dùng được máy rửa bát.", link: { shopee: "#", lazada: "", tiktok: "#" } },
      { id: "den-ngu", name: "Đèn ngủ cảm biến ánh sáng 4 màu", img: "or-den-ngu", photo: "assets/img/sp/den-ngu.jpg", range: true, prices: { tiktok: 27736 }, sold: 131323, badge: "", freeship: false,
        why: "Tự bật khi trời tối, tự tắt khi sáng, 4 màu — gắn hành lang, đầu giường đều tiện, giá chưa tới 30k.", link: { shopee: "", lazada: "", tiktok: "#" } }
    ]
  },
  {
    id: "du-lich", name: "Dân xê dịch", short: "Du lịch", img: "cat-du-lich",
    desc: "Hành lý gọn thì chuyến đi mới nhẹ đầu. Bộ đồ nghề giúp bạn xếp đồ nhanh, đi xa an toàn và có ảnh đẹp.",
    needs: ["Gọn nhẹ", "Bền", "Chụp ảnh"],
    skip: ["Vali size lớn cho chuyến 3–4 ngày — vali xách tay còn đỡ được tiền ký gửi.", "Máy ảnh đắt tiền khi chỉ đi 1–2 chuyến/năm — điện thoại đời mới đã chụp rất đẹp.", "Đồ du lịch dùng một lần — chọn loại dùng lại được, đỡ tiền mà đỡ rác."],
    products: [
      { id: "vali", name: "Vali khung nhôm Trang Đoàn", img: "dl-vali", photo: "assets/img/sp/vali.jpg", range: true, prices: { tiktok: 500000 }, sold: 226686, badge: "Bán chạy", freeship: false,
        why: "Khung nhôm cứng cáp. Muốn xách tay lên máy bay thì xem kỹ size và cân nặng vỏ.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "balo-trek", name: "Balo trekking 40L chống nước, có áo mưa", img: "dl-balo", prices: { shopee: 709000, lazada: 690000 }, rating: 4.6, reviews: 830, badge: "", freeship: true,
        why: "Đai hông trợ lực, lưng thoáng khí — đi Hà Giang, Tà Xùa vẫn nhẹ vai.", link: { shopee: "#", lazada: "#", tiktok: "" } },
      { id: "vi-ho-chieu", name: "Ví đựng hộ chiếu chống quét RFID, da PU", img: "dl-vi-ho-chieu", prices: { shopee: 150000, tiktok: 159000 }, rating: 4.5, reviews: 2104, badge: "Đáng tiền", freeship: true,
        why: "Hộ chiếu, vé máy bay, thẻ, sim — gọn trong một ví, không thất lạc.", link: { shopee: "#", lazada: "", tiktok: "#" } },
      { id: "kinh-ram", name: "Kính râm phân cực F4", img: "dl-kinh-ram", photo: "assets/img/sp/kinh-ram.jpg", range: true, prices: { tiktok: 98999 }, sold: 361883, badge: "", freeship: false,
        why: "Tròng phân cực giúp đỡ chói khi đi biển, chạy xe đường dài.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "may-anh", name: "Máy ảnh mirrorless cho người mới kèm lens kit", img: "dl-may-anh", prices: { shopee: 13489000, lazada: 12490000 }, oldPrice: 13990000, rating: 4.8, reviews: 312, badge: "", freeship: true,
        why: "Nhẹ hơn DSLR, ảnh đẹp hơn điện thoại hẳn khi thiếu sáng — đáng đầu tư nếu đi nhiều.", link: { shopee: "#", lazada: "#", tiktok: "" } }
    ]
  },
  {
    id: "co-dau", name: "Cô dâu sắp cưới", short: "Cưới hỏi", img: "cat-co-dau",
    desc: "Từ dạm ngõ đến ngày cưới có cả trăm thứ phải lo. Đây là những món giúp cô dâu xinh hơn, đỡ lo hơn và giữ lại kỷ niệm đẹp.",
    needs: ["Xinh ngày cưới", "Đỡ tốn kém", "Kỷ niệm đẹp"],
    skip: ["Mua đứt váy cưới chỉ mặc một ngày — thuê váy rẻ hơn 3–5 lần.", "Quà cảm ơn in tên riêng số lượng lớn — khách hay bỏ lại, chọn món dùng được.", "Giày cưới chỉ đi một lần — chọn đôi còn mang đi làm, đi tiệc được."],
    products: [
      { id: "hoa-cuoi", name: "Hoa cưới cầm tay hoa lụa cao cấp tông hồng pastel", img: "cd-hoa-cuoi", prices: { shopee: 769000, tiktok: 750000 }, oldPrice: 950000, rating: 4.9, reviews: 1240, badge: "Bán chạy", freeship: true,
        why: "Hoa lụa không héo, chụp ảnh cưới, ăn hỏi, đãi tiệc đều dùng được — xong còn giữ làm kỷ niệm.", link: { shopee: "#", lazada: "", tiktok: "#" } },
      { id: "nhan-cuoi", name: "Cặp nhẫn cưới vàng 14K trơn, khắc tên miễn phí", img: "cd-nhan", prices: { shopee: 6490000, lazada: 6689000 }, oldPrice: 7290000, rating: 4.8, reviews: 860, badge: "Đáng tiền", freeship: true,
        why: "Kiểu trơn cổ điển, đeo hằng ngày không vướng. Nên chọn shop có giấy kiểm định và khắc tên miễn phí.", link: { shopee: "#", lazada: "#", tiktok: "" } },
      { id: "bong-tai", name: "Bông tai bạc Hà Tuấn Jewelry", img: "cd-bong-tai", photo: "assets/img/sp/bong-tai.jpg", range: true, prices: { tiktok: 331000 }, sold: 31490, badge: "", freeship: false,
        why: "Bông tai nụ bạc 925 đính đá moissanite, đeo hằng ngày được. Shop bán theo chiếc hoặc theo đôi, nhớ chọn đúng.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "giay-cuoi", name: "Giày cao gót mũi nhọn đính đá Hana", img: "cd-giay", photo: "assets/img/sp/giay-cuoi.jpg", prices: { tiktok: 205000 }, sold: 68776, badge: "", freeship: false,
        why: "Mũi nhọn đính đá, cưới xong vẫn mang đi tiệc được. Xem kỹ chiều cao gót và bảng size.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "nen-thom", name: "Lọ tỏa hương thơm phòng Lovenose", img: "cd-nen", photo: "assets/img/sp/nen-thom.jpg", range: true, prices: { tiktok: 52900 }, sold: 750515, badge: "Bán chạy", freeship: false,
        why: "Thơm dịu cả căn phòng mà không cần đốt lửa — an toàn cho phòng tân hôn, làm quà cảm ơn phù dâu cũng xinh.", link: { shopee: "", lazada: "", tiktok: "#" } }
    ]
  },
  {
    id: "bieu-bo-me", name: "Quà biếu bố mẹ", short: "Quà tặng", img: "cat-bieu-bo-me",
    desc: "Quà cho bố mẹ không cần đắt, cần dùng được hằng ngày và tốt cho sức khoẻ. Món nào cũng dễ dùng.",
    needs: ["Sức khoẻ", "Dễ dùng", "Bền"],
    skip: ["Ghế massage toàn thân giá chục triệu — bố mẹ thường ít dùng, máy massage chân là đủ.", "Thực phẩm chức năng không rõ nguồn gốc — hỏi bác sĩ trước khi mua.", "Đồ công nghệ nhiều nút — chọn món bấm một nút là dùng được."],
    products: [
      { id: "huyet-ap", name: "Máy đo huyết áp bắp tay, màn hình số lớn có giọng đọc", img: "bm-huyet-ap", prices: { shopee: 790000, lazada: 829000, tiktok: 859000 }, rating: 4.8, reviews: 3620, badge: "Bán chạy", freeship: true,
        why: "Số to, đọc kết quả bằng giọng nói, lưu lịch sử đo cho 2 người.", link: { shopee: "#", lazada: "#", tiktok: "#" } },
      { id: "tra", name: "Trà gừng đường nâu An Nhiên", img: "bm-tra", photo: "assets/img/sp/tra.jpg", range: true, prices: { tiktok: 140000 }, sold: 184522, badge: "", freeship: false,
        why: "Trà gừng đường nâu, pha nước nóng là uống. Có đường nên bố mẹ kiêng đường thì cân nhắc.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "am", name: "Ấm siêu tốc lõi inox 304, 3,2L", img: "bm-am", photo: "assets/img/sp/am.jpg", prices: { tiktok: 150000 }, sold: 20438, badge: "", freeship: false,
        why: "Ấm siêu tốc lõi inox 304, 2 lớp cách nhiệt, tự ngắt khi sôi — bố mẹ dùng an toàn.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "dong-ho-treo", name: "Đồng hồ treo tường kim trôi 20cm", img: "bm-dong-ho", photo: "assets/img/sp/dong-ho-treo.jpg", range: true, prices: { tiktok: 69800 }, sold: 41583, badge: "Đáng tiền", freeship: false,
        why: "Kim trôi không tiếng tích tắc, mặt số rõ — treo phòng ngủ không làm mất giấc.", link: { shopee: "", lazada: "", tiktok: "#" } },
      { id: "hop-qua", name: "Hộp quà Tết tự chọn: hạt, trà, mứt cao cấp", img: "bm-hop-qua", prices: { shopee: 909000, tiktok: 890000 }, oldPrice: 1090000, rating: 4.6, reviews: 520, badge: "", freeship: true,
        why: "Tự chọn món theo khẩu vị bố mẹ, gói sẵn kèm thiệp viết tay.", link: { shopee: "#", lazada: "", tiktok: "#" } }
    ]
  }
];

/* =========================================================
   BÀI REVIEW MẪU — thay bằng trải nghiệm thật của bạn
   ========================================================= */
const REVIEWS = [
  {
    id: "may-hut-sua", product: "may-hut-sua",
    title: "Review máy hút sữa điện đôi không dây sau 30 ngày: có đáng 1,3 triệu?",
    score: 8.7, readTime: 6, date: "10/11/2026", author: "Vun Vén",
    summary: "Gọn, êm, rảnh tay thật sự — rất hợp mẹ đi làm lại hoặc mẹ có con bám. Điểm trừ là phễu hơi khó lắp lần đầu và lượng sữa có thể thấp hơn máy để bàn với một số mẹ.",
    verdict: "Nên mua nếu bạn cần hút sữa lúc đang làm việc khác. Nếu chỉ hút ở nhà và cần tối đa lượng sữa, máy để bàn vẫn ổn định hơn.",
    saveTips: ["Canh các ngày đôi (11.11, 12.12): máy hút sữa thường giảm thêm 10–15% so với ngày thường.", "Hỏi shop có bán riêng phễu, van thay thế không — hỏng phụ kiện thì thay phụ kiện, không phải mua máy mới.", "Nếu chỉ hút 1–2 tháng, cân nhắc thuê máy hoặc mua lại máy cũ còn bảo hành."],
    scores: { "Thiết kế": 9, "Lực hút": 8.5, "Độ êm": 9, "Pin": 8, "Dễ vệ sinh": 8.5, "Giá trị": 9 },
    pros: ["Đeo gọn trong áo ngực, không dây rợ — vừa hút vừa bế con, gõ máy tính được", "9 mức lực hút + 3 chế độ (kích sữa, hút, massage) dễ tinh chỉnh", "Tiếng ồn nhỏ (khoảng 45dB), hút trong phòng họp vẫn kín đáo", "Phễu silicone mềm, ít gây đau đầu ti"],
    cons: ["Lần đầu lắp phễu hơi lóng ngóng, cần xem kỹ hướng dẫn", "Cốc chứa chỉ khoảng 180ml/bên, mẹ nhiều sữa phải đổ giữa chừng", "Pin đủ khoảng 4–5 cữ, phải sạc mỗi ngày"],
    specs: [["Loại", "Điện đôi, không dây (wearable)"], ["Mức lực hút", "9 mức, 3 chế độ"], ["Dung tích cốc", "~180ml mỗi bên"], ["Pin", "Sạc Type-C, ~4–5 cữ/lần sạc"], ["Chất liệu", "Nhựa PP & silicone y tế, không BPA"], ["Bảo hành", "12 tháng (tuỳ shop)"]],
    sections: [
      { h: "Mở hộp & thiết kế", p: "Hộp gồm 2 cụm máy, 2 bộ phễu size 24mm (kèm miếng giảm size 21mm), dây sạc và túi đựng. Cầm lên khá nhẹ, mỗi bên chừng 200g. Khi đeo vào áo ngực cho con bú, nhìn từ ngoài chỉ hơi phồng — mặc áo khoác mỏng là gần như không ai để ý." },
      { h: "Lực hút & cảm giác khi dùng", p: "Chế độ kích sữa (rung nhanh, nhẹ) chạy khoảng 2 phút rồi chuyển sang chế độ hút. Ở mức 4–6, cảm giác khá giống bé bú, không đau. Trong 30 ngày dùng, lượng sữa mỗi cữ khoảng 120–160ml cả hai bên — ngang với máy để bàn cũ của mình, nhưng thời gian hút lâu hơn khoảng 3–5 phút." },
      { h: "Pin & tiếng ồn", p: "Sạc đầy mất khoảng 2 tiếng, dùng được 4–5 cữ 15 phút. Tiếng máy nhỏ, giống tiếng quạt laptop. Mình đã hút trong lúc họp online mà đồng nghiệp không phát hiện ra." },
      { h: "Vệ sinh", p: "Tháo rời được 5 bộ phận, không có khe hẹp khó chùi. Rửa bằng nước ấm và nước rửa bình, có thể cho vào máy tiệt trùng (trừ phần thân máy). Mất khoảng 5 phút cho 2 bên." }
    ],
    fitFor: ["Mẹ đi làm lại, cần hút sữa ở công ty", "Mẹ có con bám, cần rảnh tay", "Mẹ hay di chuyển, đi xa"],
    notFor: ["Mẹ cần kích sữa mạnh, nhiều sữa (>200ml/bên)", "Ngân sách dưới 800k"]
  },
  {
    id: "ghe-cong-thai-hoc", product: "ghe-cong-thai-hoc",
    title: "Ghế công thái học dưới 4 triệu: 3 tháng ngồi 10 tiếng/ngày, lưng thay đổi thế nào?",
    score: 8.4, readTime: 7, date: "02/11/2026", author: "Vun Vén",
    summary: "Khoản đầu tư đáng giá nhất cho người ngồi máy cả ngày. Tựa thắt lưng và tay vịn 4D làm rất tốt, lưới thoáng mát. Bù lại, lắp ráp mất ~30 phút và lưới ngồi hơi cứng với người dưới 50kg.",
    verdict: "Nếu bạn ngồi trên 6 tiếng/ngày, đây là món nên mua trước cả màn hình mới. Người nhỏ con nên ngồi thử hoặc chọn bản đệm mút.",
    saveTips: ["Không hay ngả lưng thì chọn bản không tựa đầu — rẻ hơn khoảng 500.000₫.", "Ghế trưng bày hoặc hộp móp thường giảm 20–30% mà vẫn đủ bảo hành.", "So giá cùng một mẫu ở cả 3 sàn — có lúc chênh nhau 400.000–600.000₫."],
    scores: { "Đỡ lưng": 9, "Tuỳ chỉnh": 9, "Thoáng mát": 9, "Độ hoàn thiện": 7.5, "Lắp ráp": 7, "Giá trị": 8.5 },
    pros: ["Tựa thắt lưng chỉnh độ cao và độ sâu, ôm sát cột sống", "Tay vịn 4D, kê tay ngang bàn phím rất tự nhiên", "Lưng và đệm lưới thoáng, mùa hè ngồi không bí", "Ngả 135° có khoá, nghỉ trưa ngay tại bàn"],
    cons: ["Lắp ráp hơi mất công (~30 phút)", "Lưới đệm ngồi hơi cứng với người nhẹ cân", "Một số khớp nhựa chưa thật sự cao cấp"],
    specs: [["Chất liệu", "Lưới Hàn Quốc, khung nhựa PA + chân hợp kim nhôm"], ["Tựa đầu", "Chỉnh cao thấp & góc"], ["Tay vịn", "4D"], ["Góc ngả", "90°–135°, khoá nhiều nấc"], ["Tải trọng", "Tối đa ~150kg"], ["Bảo hành", "Khung 3 năm, piston 1 năm (tuỳ shop)"]],
    sections: [
      { h: "Vì sao founder nên đầu tư ghế trước tiên?", p: "Giai đoạn chạy MVP, mình ngồi trung bình 10 tiếng/ngày. Sau 2 tháng dùng ghế xoay văn phòng thường, lưng dưới bắt đầu nhức mỗi chiều. Một chiếc ghế tốt không làm bạn làm việc giỏi hơn, nhưng giúp bạn làm việc được lâu hơn mà không phải trả giá bằng sức khoẻ." },
      { h: "Trải nghiệm sau 3 tháng", p: "Tuần đầu cần làm quen vì tựa thắt lưng đẩy lưng thẳng hơn thói quen cũ. Từ tuần thứ hai, cơn nhức lưng chiều gần như biến mất. Tay vịn 4D giúp vai thả lỏng khi gõ phím — đây là điểm mình đánh giá cao nhất." },
      { h: "Lắp ráp & chất lượng hoàn thiện", p: "Hướng dẫn bằng hình khá dễ hiểu, cần 1 người làm khoảng 30 phút. Khung chắc, không ọp ẹp; tuy vậy vài chi tiết nhựa ở cần gạt hơi thô so với ghế 8–10 triệu. Ở tầm giá dưới 4 triệu thì chấp nhận được." },
      { h: "Mẹo chỉnh ghế đúng cách", p: "Chỉnh chiều cao sao cho đùi song song sàn, bàn chân chạm đất. Tựa thắt lưng đặt ngang thắt lưng (ngay trên cạp quần). Tay vịn ngang mặt bàn để khuỷu tay vuông góc 90°. Màn hình cao ngang tầm mắt." }
    ],
    fitFor: ["Founder, freelancer ngồi máy trên 6 tiếng/ngày", "Người đã bắt đầu đau lưng dưới", "Phòng làm việc nóng, cần ghế thoáng"],
    notFor: ["Người dưới 50kg (nên chọn bản đệm mút)", "Chỉ ngồi 1–2 tiếng/ngày"]
  },
  {
    id: "tai-nghe-anc", product: "tai-nghe-anc",
    title: "Tai nghe chống ồn dưới 1 triệu: có ‘chống ồn thật’ hay chỉ là quảng cáo?",
    score: 8.1, readTime: 5, date: "28/10/2026", author: "Vun Vén",
    summary: "Chống ồn đủ dùng cho xe buýt, quán cà phê, thư viện — giảm rõ tiếng ồn tần số thấp. Âm thanh hơi thiên bass, pin tốt. Đừng kỳ vọng bằng tai nghe 5–6 triệu, nhưng ở tầm giá này rất đáng tiền.",
    verdict: "Lựa chọn hời nhất cho sinh viên muốn trải nghiệm ANC lần đầu. Nếu bạn cần mic gọi điện thật tốt ở nơi đông người thì nên cân nhắc thêm.",
    saveTips: ["Khi hãng ra bản mới, bản năm ngoái thường giảm khoảng 30% mà chất lượng gần như không khác.", "Kiểm tra voucher dành cho sinh viên trên sàn trước khi thanh toán.", "Không cần mua hộp bảo vệ đắt tiền — ốp silicon vài chục nghìn là đủ."],
    scores: { "Chống ồn": 8, "Âm thanh": 8, "Pin": 8.5, "Đeo thoải mái": 8.5, "Mic": 7, "Giá trị": 9.5 },
    pros: ["ANC giảm rõ tiếng động cơ, điều hoà, tiếng xe", "Pin ~7 tiếng (bật ANC), cả hộp ~30 tiếng", "Có chế độ xuyên âm để nghe thông báo, nói chuyện", "App chỉnh EQ, cập nhật firmware"],
    cons: ["Mic thu cả tiếng ồn xung quanh khi gọi ở ngoài đường", "Âm bass hơi dày, nghe nhạc acoustic chưa thật mộc", "Hộp sạc nhựa bóng dễ trầy"],
    specs: [["Kết nối", "Bluetooth 5.3, độ trễ thấp khi chơi game"], ["Chống ồn", "ANC lai, tối đa ~40dB (theo nhà sản xuất)"], ["Pin", "~7h (ANC), tổng ~30h với hộp"], ["Sạc", "Type-C, sạc nhanh 10 phút = 2h"], ["Kháng nước", "IPX4"], ["Bảo hành", "12 tháng (tuỳ shop)"]],
    sections: [
      { h: "Chống ồn có thật không?", p: "Có — với tiếng ồn đều và trầm như động cơ xe buýt, máy lạnh, tiếng quạt, ANC giảm rất rõ. Với tiếng người nói chuyện (tần số cao) thì chỉ giảm một phần. Trong thư viện hay quán cà phê, bật ANC + nhạc nhỏ là đủ tập trung." },
      { h: "Chất âm", p: "Mặc định thiên bass, nghe nhạc pop, EDM, rap rất 'đã'. Vào app chỉnh EQ giảm bớt dải trầm thì nghe ballad, podcast cân bằng hơn. Độ chi tiết ở mức khá so với tầm giá." },
      { h: "Đeo cả ngày có đau tai không?", p: "Mỗi bên khoảng 5g, kèm 3 size nút tai. Mình đeo liên tục 3 tiếng học online không bị nhức. Chọn đúng size nút tai cũng giúp chống ồn thụ động tốt hơn." }
    ],
    fitFor: ["Sinh viên học thư viện, đi xe buýt", "Người làm việc ở quán cà phê", "Ai muốn thử ANC lần đầu với ngân sách nhỏ"],
    notFor: ["Người hay gọi điện ở nơi đông người", "Audiophile cần âm thanh trung tính"]
  }
];

/* Thứ tự hiển thị các nhóm (ưu tiên khách nữ). Muốn đổi thứ tự thì sửa danh sách này. */
const PERSONA_ORDER = ["me-bim", "skincare", "co-dau", "van-phong", "o-rieng", "bieu-bo-me", "sinh-vien", "gymer", "du-lich", "khoi-nghiep"];
PERSONAS.sort((a, b) => PERSONA_ORDER.indexOf(a.id) - PERSONA_ORDER.indexOf(b.id));
