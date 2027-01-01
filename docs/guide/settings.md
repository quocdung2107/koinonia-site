---
title: Cài đặt
description: Đổi ngôn ngữ, bật chế độ Đầy đủ, thêm gói ngôn ngữ, nối thiết bị khác để chuyển slide và bảng phím tắt.
---

# Cài đặt

Nút ⚙ ở thanh trên cùng mở cài đặt của máy này. Nút **Cài đặt Phiên** ở tab Soạn chỉ đổi Phiên đang mở.

## Cài đặt của máy

- **Chung:** ngôn ngữ, giao diện sáng hoặc tối, chế độ **Cơ bản** hay **Đầy đủ**.
- **Kinh Thánh:** thêm, kiểm tra và xoá [bản dịch](/guide/bible-data).
- **Tài khoản:** chỉ cần khi hội thánh muốn [chia sẻ bài hát](/guide/songs#bai-hat-chia-se).
- **Kết nối (API):** cho thiết bị khác chuyển slide, xem [bên dưới](#ket-noi-api).
- **Giới thiệu:** số phiên bản, cách liên hệ và nút **Xuất báo cáo lỗi…**.

Hướng dẫn nói tới một nút mà bạn tìm không ra thì gần như chắc là máy đang ở chế độ **Cơ bản**. Đổi sang **Đầy đủ** ở mục **Chung**.

## Cài đặt Phiên

**Màn hình chiếu** và **Luồng màn hình** có [trang riêng](/guide/outputs). Còn lại nằm ở **Cài đặt mặc định**:

| Mục | Đổi gì |
|---|---|
| **Khuôn Phiên** | Lấy thiết lập của một Khuôn cho Phiên đang mở |
| **Chủ đề mặc định** | Chủ đề của slide tạo từ nay về sau |
| **Bố cục mặc định theo loại trang** | Bộ thiết kế cho bài hát, Kinh Thánh, bài giảng, văn bản |
| **Chuyển slide của Phiên** | Cách slide này sang slide kia. Ban đầu là **Chuyển ngay** |
| **Đồng hồ của Phiên** | Đồng hồ đếm ngược dùng khi chiếu |
| **Kiểm tra tràn chữ** | Có báo tràn chữ ngay lúc sửa hay không. Lưu theo máy |
| **Nền động** | [Chất lượng nền động](/guide/backgrounds#hieu-nang). Lưu theo máy |

## Ngôn ngữ và gói ngôn ngữ

Koinonia có sẵn tiếng Việt và tiếng Anh. Muốn giao diện bằng tiếng khác, bạn tự làm một gói ngôn ngữ:

1. Ở **Cài đặt → Chung**, bấm **Xuất mẫu dịch (EN)**. Bạn có một tệp JSON chứa mọi dòng chữ của ứng dụng bằng tiếng Anh.
2. Điền mã và tên ngôn ngữ ở phần `manifest`, rồi dịch phần chữ bên phải dấu hai chấm. Phần bên trái giữ nguyên. Đưa tệp này cho một công cụ AI dịch cũng được, sau đó nhờ người biết tiếng đó đọc lại.
3. Bấm **+ Nhập Language Pack…** và chọn tệp đã dịch.

Trang trên điện thoại cũng dùng gói này. Với những tiếng viết từ phải sang trái, giao diện tự đổi chiều.

Gói ngôn ngữ chỉ dịch nút bấm và lời hướng dẫn trong ứng dụng. Kinh Thánh vẫn lấy từ [bản dịch](/guide/bible-data) bạn cài.

## Kết nối (API) {#ket-noi-api}

Phần này dành cho người biết chút kỹ thuật, muốn chuyển slide từ một bàn phím điều khiển hay phần mềm khác. Nó chỉ có ở chế độ **Đầy đủ** và ban đầu đang tắt.

1. Bấm **Bật kết nối**.
2. Thiết bị nằm ở máy khác thì bật thêm **Cho máy khác trong mạng điều khiển**.
3. Chép **Địa chỉ** và **Khoá** sang thiết bị đó.

Mỗi yêu cầu gửi kèm tiêu đề `Authorization: Bearer <khoá>`:

| Yêu cầu | Tác dụng |
|---|---|
| `GET /api/v1/state` | Đang chiếu hay không, slide hiện tại, slide kế |
| `GET /api/v1/slides` | Danh sách slide của Màn hình chính |
| `POST /api/v1/next`, `/prev` | Tiếp, Trước |
| `POST /api/v1/blank` với `{"on": true}` | Ẩn hình. `false` để hiện lại |
| `POST /api/v1/goto` với `{"index": 5}` | Tới slide thứ 5 |

Mỗi giây nhận tối đa 20 lệnh. Qua đường này không bắt đầu hay kết thúc chiếu được, cũng không sửa được slide.

Ai có khoá đều chuyển được slide, và lệnh đi trong mạng không được mã hoá. Chỉ bật cho máy khác khi đang ở mạng riêng của hội thánh.

## Phím tắt

Bấm **?** ở tab Soạn để xem đầy đủ. Cửa sổ Điều khiển có [bảng phím riêng](/guide/controller#phim-tat).

| Phím | Tác dụng |
|---|---|
| Ctrl+1 tới Ctrl+4 | Chuyển giữa bốn tab chính |
| F5 | Mở hoặc đóng cửa sổ Điều khiển |
| Ctrl+Enter | Chiếu slide đang chọn |
| Ctrl+Z, Ctrl+Shift+Z | Hoàn tác, làm lại |
| Ctrl+X, Ctrl+C, Ctrl+V | Cắt, chép, dán slide, Nhóm hoặc lớp |
| Ctrl+con lăn, Ctrl+0 | Phóng to thu nhỏ, về vừa khung |
| V, H | Công cụ Chọn, công cụ Tay |
