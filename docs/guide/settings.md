---
title: Cài đặt
description: Cài đặt của máy, Cài đặt Phiên, chế độ Cơ bản và Đầy đủ, ngôn ngữ, Kết nối (API) và phím tắt.
---

# Cài đặt

Có hai chỗ:

- ⚙ trên thanh tiêu đề mở **Cài đặt** của máy này, dùng chung cho mọi Phiên.
- **Cài đặt Phiên** ở tab Soạn chỉ áp cho Phiên đang mở.

## Cài đặt của máy

| Mục | Nội dung |
|---|---|
| **Chung** | Ngôn ngữ, gói ngôn ngữ, giao diện sáng hoặc tối, chế độ **Cơ bản** hoặc **Đầy đủ** |
| **Kinh Thánh** | Nạp, kiểm tra, xoá bản dịch, xem [Bản dịch Kinh Thánh](/guide/bible-data) |
| **Tài khoản** | Đăng nhập Google và hội thánh, chỉ cần khi [công khai bài hát](/guide/songs#bai-hat-chia-se) |
| **Kết nối (API)** | Cho thiết bị, phần mềm khác chuyển slide (chế độ Đầy đủ) |
| **Giới thiệu** | Phiên bản, liên hệ, giấy phép phông chữ, **Xuất báo cáo lỗi…** |

## Cài đặt Phiên

**Màn hình chiếu** và **Luồng màn hình**: xem [Màn hình chiếu & Luồng màn hình](/guide/outputs).

**Cài đặt mặc định:**

| Mục | Ý nghĩa |
|---|---|
| **Khuôn Phiên** | Áp thiết lập của một Khuôn vào Phiên đang mở |
| **Chủ đề mặc định** | Chủ đề cho slide mới sinh |
| **Bố cục mặc định theo loại trang** | Bộ thiết kế và bố cục cho từng loại nội dung |
| **Chuyển slide của Phiên** | Chuyển cảnh cho mọi slide chưa tự chọn; mặc định là **Chuyển ngay** |
| **Đồng hồ của Phiên** | Đồng hồ dùng ở cửa sổ Điều khiển, lớp phủ và hành động tự động |
| **Kiểm tra tràn chữ** | Theo máy. Tắt (mặc định): chỉ đo lúc sinh slide và khi bấm Kiểm tra toàn bộ |
| **Nền động** | Theo máy. Chất lượng (Tự động, Cao, Tiết kiệm, Tắt) và bảng đo hiệu năng |

## Ngôn ngữ và gói ngôn ngữ

Giao diện có sẵn tiếng Việt và tiếng Anh. Thêm ngôn ngữ khác bằng gói ngôn ngữ:

1. **Xuất mẫu dịch (EN)** để lấy file JSON tiếng Anh.
2. Điền mã, tên ngôn ngữ trong phần `manifest`, dịch phần giá trị, giữ nguyên khoá.
3. **+ Nhập Language Pack…** và chọn file đã dịch.

Gói ngôn ngữ áp cho cả trang trên điện thoại. Ngôn ngữ viết từ phải sang trái tự đổi chiều giao diện.

## Kết nối (API) {#ket-noi-api}

Phần này để một thiết bị hoặc phần mềm khác, ví dụ bàn phím điều khiển hay kịch bản riêng, chuyển slide trên Màn hình chính. Mặc định tắt.

1. Bấm **Bật kết nối**.
2. Thiết bị nằm ở máy khác thì bật thêm **Cho máy khác trong mạng điều khiển**.
3. Chép **Địa chỉ** và **Khoá** sang thiết bị. Mọi yêu cầu cần tiêu đề `Authorization: Bearer <khoá>`.

| Yêu cầu | Tác dụng |
|---|---|
| `GET /api/v1/state` | Trạng thái: đang chiếu hay không, slide hiện tại, slide kế |
| `GET /api/v1/slides` | Danh sách slide của Màn hình chính |
| `POST /api/v1/next`, `/prev` | Tiếp, Trước |
| `POST /api/v1/blank` với `{"on": true}` | Ẩn hình; `false` để hiện lại |
| `POST /api/v1/goto` với `{"index": 5}` | Tới slide thứ 5 |

Kết nối này không bắt đầu, kết thúc chiếu và không sửa nội dung. Ai có khoá đều chuyển được slide, nên đừng đưa khoá lên chỗ công khai.

## Phím tắt

Bấm **?** ở tab Soạn, hoặc F1 trong cửa sổ Điều khiển, để xem bảng đầy đủ.

| Phím | Ở đâu | Tác dụng |
|---|---|---|
| Ctrl+1 tới Ctrl+4 | Cửa sổ chính | Chuyển tab |
| Ctrl+Z / Ctrl+Shift+Z | Soạn | Hoàn tác / Làm lại |
| Ctrl+Enter | Soạn | Chiếu slide đang chọn |
| Ctrl+X, C, V | Cây slide, canvas | Cắt, chép, dán slide, Nhóm hoặc lớp |
| Ctrl + cuộn, Ctrl + 0 | Canvas | Thu phóng, vừa khung |
| V / H / giữ Space | Canvas | Công cụ Chọn / Tay / Tay tạm thời |
| Shift khi kéo | Canvas | Giữ tỉ lệ khi đổi cỡ, xoay theo bước 15° |
| Alt khi kéo | Canvas | Tắt đường gióng |

Phím của cửa sổ Điều khiển nằm ở [trang riêng](/guide/controller#phim-tat).
