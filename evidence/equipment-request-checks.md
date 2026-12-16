# Bằng chứng tự kiểm — Yêu cầu thiết bị

Ngày thực hiện: **16/12/2026**. Các bước API dùng GET và một POST không hợp lệ; không tạo booking mới.

## 1. Build giao diện

Lệnh: `npm run build`

Kết quả: Vite build thành công, 31 modules transformed; sinh bundle production trong `dist/`.

## 2. Bảo toàn lịch cũ và dữ liệu DB

Lệnh: `npm run show:bookings`

Kết quả quan sát trong DB trước và sau các kiểm tra API:

|  ID | Tiêu đề        | Hủy lúc                    | equipment               |
| --: | -------------- | -------------------------- | ----------------------- |
|   1 | Họp nhóm tuần  | `null`                     | `null`                  |
|   2 | Demo cho khách | `null`                     | `null`                  |
|   3 | Phỏng vấn      | `null`                     | `null`                  |
|   4 | Test thiet bi  | `2026-12-15T07:34:35.386Z` | `["Máy chiếu","Micro"]` |
|   5 | Test thiet bi  | `2026-12-15T07:34:35.396Z` | `["Máy chiếu","Micro"]` |

Ba lịch ban đầu vẫn còn nguyên. Hai dòng test đã hủy được giữ lại, phù hợp quy ước không xóa lịch; chúng không nằm trong danh sách lịch hoạt động.

## 3. API GET và validation

`GET /api/bookings` trả về ba lịch đang hoạt động với `equipment: []` cho dữ liệu cũ có cột `NULL`:

|  ID | Tiêu đề        | equipment trả về |
| --: | -------------- | ---------------- |
|   1 | Họp nhóm tuần  | `[]`             |
|   3 | Phỏng vấn      | `[]`             |
|   2 | Demo cho khách | `[]`             |

`POST /api/bookings` với `equipment: ["Tivi"]` trả về:

- HTTP `400`
- Body: `{"error":"Thiết bị không hợp lệ"}`
- Không tạo booking mới (validation trả lỗi trước lệnh ghi DB).

## 4. Kiểm tra giao diện

Mở trang Đặt phòng trên ứng dụng Vite. Trình duyệt hiển thị checkbox `Máy chiếu`, `Micro`, `Bảng trắng`; cả ba đều chưa chọn theo mặc định. Form cũng có các trường phòng, nội dung, ngày và giờ.

## 5. Đối chiếu mã nguồn và giới hạn

- Đã đọc `src/BookingForm.jsx`: danh sách lựa chọn theo đúng thứ tự spec, gửi `equipment` và header JSON.
- Đã đọc `src/MyBookings.jsx`: dòng `Cần: ...` chỉ render khi mảng thiết bị có phần tử; handler đổi giờ cập nhật thẻ từ booking API trả về.
- Đã đọc `server/index.js`: API chuẩn hóa whitelist và sao chép thiết bị qua reschedule.
- POST hợp lệ, thứ tự chuẩn khi lưu và PATCH reschedule chưa được chạy runtime trong lần này để tránh thêm lịch sử vào DB. Không coi các trường hợp đó là đã kiểm thử runtime.
