# Nhật ký làm việc với AI — Yêu cầu thiết bị

## 16/12/2026 — Rà soát và bổ sung hồ sơ

### Yêu cầu và quyết định

- Người dùng phản hồi rằng thiếu `ai-log.md`, thư mục `evidence/`, ghi nhận duyệt/sửa kế hoạch và phần giải thích quy trình.
- Đọc lại spec, quy ước dự án và kế hoạch. Mã nguồn hiện có đã gồm migration an toàn, kiểm tra/chuẩn hóa dữ liệu ở API, ô chọn thiết bị và hiển thị trên thẻ.
- Giữ phạm vi spec; không mở rộng tính năng và không sửa mã ứng dụng khi chưa có lỗi cần sửa.
- Cập nhật kế hoạch với trạng thái task, kết luận rà soát và quyết định giữ thứ tự **Dữ liệu → API → Màn hình**.
- Ghi rõ biên bản rà soát là bổ sung sau khi code đã tồn tại. Không tạo mốc giả rằng plan đã được duyệt trước lần viết code ban đầu.
- Sau đó hỏi người dùng duyệt rõ kế hoạch; người dùng đồng ý giữ nguyên phạm vi spec, thứ tự task và cách kiểm hiện tại. Ghi nhận quyết định này ở `docs/plans/equipment-request.md` với ngày hiện tại, không hồi tố.

### Tự kiểm đã thực hiện

- `npm run build`: thành công.
- `npm run show:bookings`: ba lịch ban đầu còn nguyên; hai dòng kiểm thử đã hủy có `cancelled_at`, vẫn được lưu theo quy ước không xóa lịch.
- API `GET /api/bookings`: ba lịch còn hoạt động trả về `equipment: []` khi DB lưu `NULL`.
- Gửi `POST /api/bookings` với thiết bị `Tivi`: HTTP `400`, lỗi `Thiết bị không hợp lệ`.
- Mở UI trên trình duyệt: form có đủ ba checkbox và mặc định không chọn.
- Không tạo booking mới trong lần rà soát này; DB không bị thay đổi bởi các bước tự kiểm.

### Giới hạn bằng chứng

- Chưa chạy POST hợp lệ và PATCH đổi lịch trong lần rà soát này vì chúng sẽ ghi thêm dữ liệu lịch sử vào DB của workspace. Phần chuẩn hóa và sao chép thiết bị khi đổi lịch đã được kiểm tra bằng đọc mã nguồn, không ghi nhận như kiểm thử runtime.
- Không có bằng chứng đáng tin cậy về việc duyệt kế hoạch trước lần triển khai ban đầu; ghi nhận này không thay thế được mốc lịch sử đó.
- Chi tiết kết quả và dữ liệu quan sát nằm trong `evidence/equipment-request-checks.md`.
