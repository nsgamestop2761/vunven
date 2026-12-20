# Hoàn tiền tự động 45%

Live: https://hoantien.vunven.com

## Đã chạy

- Khách được cấp mã khách và ví theo thiết bị, token chỉ lưu bản băm SHA-256 trong D1 `hoantien-vunven`.
- Mỗi link tạo có `link_id` riêng. Link gắn `utm_source=<link_id>`, `sub1=vv_<khách>_<link>`, `sub2=<sàn>`, `sub3=<customer_id>`.
- Bảng `links`, `transactions`, `withdrawals`, `sync_runs` trong Cloudflare D1.
- Giao dịch chống trùng bằng khóa chính `transaction_id`. Gửi lại cùng giao dịch chỉ cập nhật trạng thái và hoa hồng.
- Hoàn tiền từng giao dịch: `floor(hoa hồng sàn duyệt x 45%)`.
- Trạng thái khách thấy: đang chờ, đã xác nhận, đã trả, không hợp lệ.
- Ví khả dụng: đã xác nhận trừ rút đang chờ duyệt, đã duyệt và đã trả.
- Rút tiền từ 10.000đ, khách nhập ngân hàng, số tài khoản, tên chủ tài khoản. Yêu cầu ở trạng thái chờ duyệt, chưa tự chuyển tiền.
- Worker cron mỗi giờ phút 17. Khi có secret `AT_API_TOKEN`, Worker tự kéo `/v1/transactions` 90 ngày gần nhất, phân trang 100 dòng.
- Endpoint postback bí mật đã bật. Secret nằm ngoài repo tại `~/workspace/hoantien-system/postback-secret`.
- Script đồng bộ thủ công bằng connector hiện có: `hoantien/sync_accesstrade.py`.

## Cần cấu hình để tự động hoàn toàn

1. Trong AccessTrade Publisher Dashboard, Tools, Postback Config, tạo postback GET tới URL trong file secret, dạng:
   `https://hoantien.vunven.com/api/postback/<secret>?transaction_id={transaction_id}&utm_source={utm_source}&sub1={sub1}&commission={commission}&status={status}&is_confirmed={is_confirmed}&merchant={merchant}&transaction_value={transaction_value}`
   Tên macro cần đối chiếu màn hình cấu hình thật của tài khoản trước khi lưu, tài liệu công khai chỉ xác nhận chắc `{utm_source}`, `{commission}`, `{status}`.
2. Hoặc cấp Access Key AccessTrade vào Worker secret `AT_API_TOKEN` qua trang bảo mật. Không dán key vào chat hay repo. Có key thì cron Worker tự đồng bộ mỗi giờ, không cần postback.
3. Tài khoản khách hiện là ví theo thiết bị. Đổi điện thoại hoặc xoá dữ liệu trình duyệt sẽ mất quyền vào ví. Cần đăng nhập email hoặc số điện thoại và OTP trước khi quảng bá rộng.
4. Duyệt và trả rút tiền: admin xem `GET /api/admin/withdrawals`, cập nhật `POST /api/admin/withdrawal` với header `x-admin-secret`, trạng thái `approved`, `paid` hoặc `rejected`. Chuyển khoản ngân hàng vẫn làm tay.

## Kiểm chứng live 21/12/2026

- `/api/health`: DB bật, postback bật, rate 0.45, API sync tắt vì chưa có `AT_API_TOKEN` trong Worker.
- Tạo khách, tạo link Shopee, postback hoa hồng 20.000đ trạng thái chờ ra hoàn 9.000đ.
- Gửi lại cùng `transaction_id` trạng thái xác nhận: vẫn 1 giao dịch, ví khả dụng 9.000đ.
- Thêm giao dịch xác nhận hoa hồng 10.000đ: tổng xác nhận 13.500đ.
- Gửi rút 10.000đ: trạng thái chờ duyệt, khả dụng còn 3.500đ.
- Dữ liệu test đã xoá khỏi D1 sau kiểm chứng.
