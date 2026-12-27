# Vun Vén — "Mua ít hơn, mua đúng hơn"

Trang gợi ý mua sắm theo tinh thần **vun vén / tiết kiệm**: mỗi nhóm chỉ 5 món cần thiết xếp theo ưu tiên,
kèm danh sách "Đừng phí tiền vào…", ngân sách gợi ý, mẹo mua rẻ hơn và so giá 3 sàn.
Site tĩnh (HTML/CSS/JS thuần, không cần build) theo phong cách sàn TMĐT: thanh tìm kiếm,
danh mục tròn, lưới sản phẩm có ảnh, giá, % giảm, sao, nút lưu (♡), trang danh mục có bộ lọc
và trang review dạng trang chi tiết sản phẩm.

10 nhóm nhu cầu: Mẹ bỉm sữa · Dân khởi nghiệp · Dân văn phòng · Sinh viên/Gen Z · Gymer ·
Tín đồ skincare · Cô dâu sắp cưới · Mới ra ở riêng · Dân xê dịch · Quà biếu bố mẹ — 50 sản phẩm, 3 bài review mẫu.

## Các trang

| File | Nội dung |
|---|---|
| `index.html` | Trang chủ: danh mục tròn, mua theo nhu cầu, bán chạy, giảm sâu, review |
| `tim-kiem.html` | Tìm món đồ, bài viết (`?q=tai nghe`) và đồ đã lưu (`?saved=1`). Trang danh mục cũ đã bỏ 28/12/2026, địa chỉ cũ chuyển về `/blog` trong `_redirects` |
| `san-pham.html` | **Trang so giá** cho mọi sản phẩm (`?id=may-hut-sua`): bảng giá 3 sàn, sàn rẻ nhất, chênh lệch |
| `review.html` | Bài review dạng trang sản phẩm (`?id=may-hut-sua`) |
| `assets/data.js` | **Toàn bộ sản phẩm, giá, link affiliate, bài review — chỉ cần sửa file này** |
| `assets/img/` | Ảnh minh hoạ (Unsplash, dùng miễn phí) |

## Trước khi đăng

1. **Link affiliate:** trong `assets/data.js`, thay các `"#"` trong `link: { shopee, lazada, tiktok }`. Để `""` thì sàn đó tự ẩn.
2. **Ảnh:** ảnh hiện tại là ảnh minh hoạ. Nên thay bằng ảnh sản phẩm thật: bỏ file vào `assets/img/` rồi đổi `img`, hoặc dán thẳng URL ảnh vào `img`.
3. **Giá từng sàn (so giá):** mỗi sản phẩm có `prices: { shopee, lazada, tiktok }` — nhập giá bạn thấy trên từng sàn,
   trang tự tìm sàn rẻ nhất và tính chênh lệch. Sửa xong nhớ đổi `PRICE_UPDATED` (ngày cập nhật) ở đầu `assets/data.js`.
   Trang tĩnh không tự lấy giá từ sàn được, nên cần cập nhật tay định kỳ (vd mỗi tuần).
   Giá gốc, số sao, số lượt đánh giá hiện cũng là **số mẫu** — thay bằng số thật.
4. **Review:** 3 bài review là bài mẫu, hãy viết lại bằng trải nghiệm thật (kể cả mục `saveTips` — mẹo mua rẻ hơn).
   Danh sách "Đừng phí tiền vào…" của từng nhóm nằm ở trường `skip` trong `assets/data.js`.
5. **Ô đăng ký email** chưa lưu dữ liệu — gắn với Mailchimp / Google Form khi cần.

## Blog

Mỗi bài là một file `bai-viet/ten-bai.md` (tên file không dấu, thành địa chỉ `vunven.com/blog/ten-bai`). Viết xong chạy:

`node scripts/tao-blog.mjs`

Script tạo `blog/ten-bai.html`, trang danh sách `blog.html`, sitemap, và thêm bài vào `BLOG` trong `assets/noi-dung.js`.
Muốn ghim bài thì thêm `pinned: true` vào bài đó trong `BLOG` rồi chạy lại script.

```
---
tieu_de: Máy massage cổ vai gáy có đáng mua không?
mo_ta: Một câu tóm tắt, hiện trên Google.
loai: Review
ngay: 29/12/2026
anh: sp/massage
video: https://www.youtube.com/watch?v=...
kenh: Tên kênh
tiep_thi: co
nut: Mua ở TikTok Shop | https://shorten.asia/...
nhap: co
---
Đoạn đầu trả lời luôn câu hỏi ở tiêu đề.

## Ưu điểm và nhược điểm
### Ưu điểm
- ...
### Nhược điểm
- ...

## Hỏi nhanh đáp gọn
**Câu hỏi?** Trả lời.
```

- `anh`: tên file trong `assets/img`, bỏ `.jpg`.
- Trong bài, một dòng `{{hinh:ten}} Chú thích` chèn hình `assets/img/blog/ten.svg`. Dòng `{{mon:id}} Đoạn chữ` đặt ảnh thật của sản phẩm cạnh đoạn đó.
- `video`: không bắt buộc. Link YouTube hoặc TikTok đầy đủ. Có video thì phải có `kenh`.
- `tiep_thi: co`: bài có link tiếp thị, trang tự thêm câu báo ở cuối bài. Bài có `{{gia:id}}` thì tự thêm ngày lấy giá ở đó luôn.
- Khung hoàn tiền ở cuối bài do script tự thêm, mức hoàn lấy từ khung ở `index.html`. Sửa mức ở trang chủ thì chạy lại script.
- `nhap: co`: đang viết, script bỏ qua. Xoá dòng này khi đăng.
- `cap_nhat: 05/01/2027`: thêm khi sửa bài cũ.

Dùng được: `**đậm**`, `[chữ](link)`, danh sách, bảng `| a | b |`, khung ghi chú `> ...`.
`{{mua:massage|Máy massage cổ vai gáy}}` đặt link vào tên món, bấm là mở thẳng món đó trên TikTok Shop. Món nào nhắc tới để mua thì dùng cách này, đừng đặt link ở giá.
`{{gia:massage}}` tự điền giá thật của sản phẩm, `{{ngay_gia}}` điền ngày lấy giá.
Tên bài dài hơn 65 chữ thì thêm dòng `tieu_de_tim:` dưới `tieu_de:`, là tiêu đề ngắn hiện trên Google. Link trong web viết không có `.html` (`blog/ten-bai`), vì Cloudflare tự bỏ đuôi đó.

Bài còn chữ "CẦN KIỂM TRA" thì script không cho đăng. Xem thử bài nháp: `node scripts/tao-blog.mjs --nhap=D:\xem-thu`.
File `.md` nằm trong thư mục web nên ai có link cũng mở được sau khi đăng. Đừng để ghi chú riêng ở đó.

## Đăng lên mạng

GitHub Pages: Settings → Pages → Deploy from branch → chọn branch & thư mục `/ (root)`.

## Tự động cập nhật giá (AccessTrade / Shopee API)

Giá và link affiliate được cập nhật **6 tiếng một lần** bằng GitHub Actions (`.github/workflows/cap-nhat-gia.yml`).
Có giá mới → file `assets/prices.js` được lưu lên GitHub → Cloudflare Pages tự cập nhật trang.

**Thiết lập một lần:**
1. Mở `data/nguon-gia.json`, dán **link sản phẩm gốc** trên Shopee / Lazada / TikTok Shop cho từng món
   (Shopee nên dùng link đầy đủ dạng `...-i.123456.789012`). Không bán ở sàn nào thì để trống.
2. GitHub → repo → **Settings → Secrets and variables → Actions → New repository secret**:
   - `ACCESSTRADE_TOKEN`: Access key lấy ở pub.accesstrade.vn → Tài khoản → Profile.
   - (tuỳ chọn) `SHOPEE_APP_ID`, `SHOPEE_APP_SECRET`: nếu có quyền Shopee Affiliate Open API.
3. (tuỳ chọn) Tab **Variables**: `AT_CAMPAIGN_SHOPEE`, `AT_CAMPAIGN_LAZADA` = campaign_id trên AccessTrade
   (bỏ trống thì script tự tìm chiến dịch Shopee/Lazada bạn đã được duyệt).
4. Tab **Actions → Cập nhật giá tự động → Run workflow** để chạy thử ngay.

Chạy thử trên máy: `ACCESSTRADE_TOKEN=xxx node scripts/update-prices.mjs --dry` (thêm `--only=may-hut-sua` để thử 1 món)

**Đã kiểm tra với tài khoản AccessTrade thật (14/11/2026):**
| Sàn | Giá tự động | Link affiliate tự tạo |
|---|---|---|
| Shopee | ✅ nếu sản phẩm có trong datafeed của AccessTrade (khoảng 12.700 sp) — muốn đủ hết thì thêm `SHOPEE_APP_ID/SECRET` | ✅ |
| TikTok Shop | ✅ | ✅ |
| Lazada | ⚠️ datafeed Lazada trên AccessTrade rất cũ (2021) nên script bỏ qua, **giữ giá nhập tay** | ✅ |
Món nào API không lấy được giá thì trang vẫn dùng giá nhập tay trong `assets/data.js`.
Lưu ý: lịch chạy tự động của GitHub chỉ chạy trên **nhánh mặc định** của repo.
