# Kế hoạch triển khai: Ghi thiết bị cần chuẩn bị

Spec nguồn: `docs/specs/equipment-request.md`
Dự án mục tiêu: `../starter-booking-app`
Thứ tự thực hiện: **Dữ liệu → API → Màn hình**.

---

## Task 1: Dữ liệu (`server/db.js`)

- **Mục tiêu**: Bổ sung cột lưu danh sách thiết bị cần chuẩn bị vào bảng `bookings` mà không làm mất dữ liệu cũ trong `server/data.db`.
- **Tệp liên quan**: `starter-booking-app/server/db.js`
- **Thay đổi dự kiến**:
  - Trong `CREATE TABLE IF NOT EXISTS bookings`, thêm cột `equipment TEXT`.
  - Kiểm tra `PRAGMA table_info(bookings)`: nếu chưa có cột `equipment` thì chạy `ALTER TABLE bookings ADD COLUMN equipment TEXT`.
  - Các dòng lịch cũ có `equipment` là `NULL`, giữ nguyên toàn bộ dữ liệu hiện có.
- **Cách kiểm**:
  1. Chạy `node -e "import('./server/db.js').then(({db}) => console.log(db.prepare('PRAGMA table_info(bookings)').all()))"` tại `starter-booking-app` để xác nhận có cột `equipment`.
  2. Chạy `npm run show:bookings` tại `starter-booking-app` để xác nhận 3 lịch cũ (`Họp nhóm tuần`, `Demo cho khách`, `Phỏng vấn`) vẫn còn nguyên.

---

## Task 2: API (`server/index.js`)

- **Mục tiêu**: Hỗ trợ nhận, kiểm tra hợp lệ, trả về và giữ nguyên thiết bị khi đổi giờ qua API.
- **Tệp liên quan**: `starter-booking-app/server/index.js`
- **Thay đổi dự kiến**:
  - Định nghĩa danh sách thiết bị hợp lệ theo đúng thứ tự: `['Máy chiếu', 'Micro', 'Bảng trắng']`.
  - `POST /api/bookings`:
    - Nhận thêm trường tùy chọn `equipment` (nếu không gửi hoặc `null` thì mặc định `[]`).
    - Kiểm tra nếu `equipment` không phải mảng hoặc có phần tử không phải chuỗi / không nằm trong 3 thiết bị hợp lệ (ví dụ `"Tivi"`) thì trả về HTTP `400` với `{error: 'Thiết bị không hợp lệ'}` và không ghi vào DB.
    - Chuẩn hóa mảng: loại bỏ trùng lặp và sắp xếp theo đúng thứ tự chuẩn `['Máy chiếu', 'Micro', 'Bảng trắng']` trước khi lưu JSON string vào cột `equipment`.
  - `GET /api/bookings` và `PATCH /api/bookings/:id/reschedule`:
    - Dùng chung hàm chuyển đổi dòng DB (`formatBooking`): parse cột `equipment` từ JSON string thành mảng (nếu `NULL` hoặc rỗng thì trả về `[]`).
    - Trong `PATCH /api/bookings/:id/reschedule`, đọc thêm `equipment` từ lịch cũ (`existing.equipment`) và sao chép sang dòng lịch mới, đồng thời trả về `booking` đã qua `formatBooking`.
- **Cách kiểm**:
  1. Khởi động server (`npm run server`) và gọi `GET /api/bookings`: các lịch cũ trả về bình thường với `equipment: []`.
  2. Gọi `POST /api/bookings` với `equipment: ["Micro", "Máy chiếu"]`: trả về `201`, `GET /api/bookings` thấy lịch mới có `equipment: ["Máy chiếu", "Micro"]` (đúng thứ tự chuẩn).
  3. Gọi `POST /api/bookings` với `equipment: ["Tivi"]`: trả về `400` và không tạo lịch mới trong DB.
  4. Gọi `PATCH /api/bookings/:id/reschedule` cho lịch vừa tạo: phản hồi `booking.equipment` và `GET /api/bookings` sau khi đổi giờ vẫn giữ nguyên `["Máy chiếu", "Micro"]`.

---

## Task 3: Màn hình (`src/BookingForm.jsx`, `src/MyBookings.jsx`)

- **Mục tiêu**: Cho phép chọn thiết bị khi đặt phòng và hiển thị thiết bị trên thẻ ở "Lịch của tôi".
- **Tệp liên quan**: `starter-booking-app/src/BookingForm.jsx`, `starter-booking-app/src/MyBookings.jsx`, `starter-booking-app/src/styles.css`
- **Thay đổi dự kiến**:
  - `BookingForm.jsx`: thêm 3 ô đánh dấu (`Máy chiếu`, `Micro`, `Bảng trắng`), mặc định không chọn; gửi mảng `equipment` khi `POST /api/bookings` (và thêm header `content-type: application/json`).
  - `MyBookings.jsx`: trên thẻ lịch, nếu `booking.equipment` có phần tử thì hiện dòng `Cần: ...` theo đúng thứ tự `Máy chiếu, Micro, Bảng trắng`; nếu rỗng thì không hiện dòng này.
- **Cách kiểm**:
  1. Đặt lịch chọn `Micro` và `Máy chiếu` → sang "Lịch của tôi" thấy `Cần: Máy chiếu, Micro`.
  2. Đặt lịch không chọn thiết bị → thẻ không có dòng `Cần:`.
  3. Đổi giờ lịch có thiết bị → thẻ mới vẫn hiện đủ thiết bị.
