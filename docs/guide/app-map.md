---
title: Tổng quan giao diện
description: Các tab, cửa sổ và khái niệm cốt lõi của Koinonia Bible 3.4.0.
---

# Tổng quan giao diện

![Tab Soạn: cây slide bên trái, canvas ở giữa, bảng chỉnh sửa bên phải](/images/3.4/vi/03-soan.webp)

## Thanh tiêu đề

| Phần | Tác dụng |
|---|---|
| **Kinh Thánh · Soạn · Thiết kế · Thư viện Phiên** | Chuyển khu vực, phím Ctrl+1 tới Ctrl+4 |
| Tên Phiên | Cho biết Phiên đang mở. Bấm để mở năm Phiên gần nhất hoặc **Đóng Phiên** |
| **Trình chiếu** | Mở cửa sổ Điều khiển. Khi đang chiếu, nút đổi thành **Đang chiếu** |
| ⚙ | **Cài đặt** của máy |

Đóng cửa sổ chính là thoát hẳn ứng dụng: Koinonia lưu xong mọi thay đổi, rồi tắt các màn hình chiếu và cửa sổ Điều khiển.

## Các cửa sổ khi trình chiếu

| Cửa sổ | Ai dùng | Mở bằng |
|---|---|---|
| **Điều khiển trình chiếu** | Người vận hành | Nút **Trình chiếu** |
| **Màn hình chiếu** | Hội chúng | Nút **Bắt đầu chiếu** trong cửa sổ Điều khiển |
| **Điện thoại** | Mục sư, ban hát, người xem | Quét mã QR trong bảng **Điều khiển từ xa** |

Màn hình chiếu không có thanh tiêu đề để hội chúng chỉ thấy nội dung.

## Thuật ngữ

**Phiên.** Trọn một buổi nhóm: slide, Nhóm, màn hình chiếu, Luồng, lớp phủ, vai trò điện thoại. Ứng dụng luôn có một Phiên đang mở. Xuất ra file `.kon` để gửi đi.

**Slide.** Một trang hiện lên màn chiếu, gồm nền và các **lớp** (chữ, ảnh, video, hình). Slide sinh từ nội dung nhớ nguồn của nó nên sinh lại được khi bạn sửa nội dung.

**Nhóm.** Một tập slide có tên, ví dụ "Thánh ca mở đầu" hay "Bài giảng". Nhóm dùng để sắp xếp, khoá, lưu lại, đóng gói và gắn kịch bản chạy.

**Danh sách phẳng.** Thứ tự thật mà nút Tiếp/Trước đi qua trên Màn hình chính. Slide ẩn hoặc slide khoá cho màn khác không nằm trong đó.

**Màn hình chiếu.** Một đầu ra hình ảnh. Có đúng một **Màn hình chính**; các màn khác là màn phụ.

**Luồng màn hình.** Quy tắc cho màn phụ: khi Màn hình chính ở slide X thì màn phụ sao chiếu, giữ nguyên, ẩn hình hay hiện một slide khác.

**Lớp phủ.** Nội dung nằm đè lên slide và không đổi khi chuyển slide: logo, chữ chạy, đồng hồ, tên diễn giả, camera.

**Bố cục, Chủ đề, Bộ thiết kế.** Bố cục quyết định vị trí và cỡ chữ; chủ đề quyết định màu, phông và nền. Bộ thiết kế gom bố cục cho từng loại trang cùng một chủ đề.

**Bản đang chiếu.** Khi đang trình chiếu, màn hình đọc một bản chụp của slide. Tab Soạn lúc đó là bản nháp; thay đổi chỉ lên màn khi bạn bấm **Đồng bộ**.

## Dữ liệu nằm ở đâu

| Dữ liệu | Nơi lưu | Khi xoá Phiên |
|---|---|---|
| Kinh Thánh, ghi chú, tô màu, Sổ tay | Thư mục dữ liệu ứng dụng | Không ảnh hưởng |
| Bộ sưu tập bài hát, Slide đã lưu, Thư viện Nhạc, Khuôn, bộ thiết kế | Thư mục dữ liệu ứng dụng | Không ảnh hưởng |
| Slide, Nhóm, màn hình chiếu, Luồng, lớp phủ, vai trò, phân đoạn | Phiên | Mất khi xoá Phiên |
| Cài đặt theo máy (chất lượng nền động, bù trễ nhạc, giao diện) | Máy đang dùng | Không đi theo Phiên |

## Dòng công việc điển hình

```
Kinh Thánh ── chọn câu, ghi chú ──► Sổ tay bài học
                                        │ Tạo slide
                                        ▼
Thư viện Phiên ── bài hát, Khuôn ──►  Soạn  ◄── Thiết kế
                                        │
                        Điều khiển ─────┼───── Điện thoại
                                        ▼
                                 Màn hình chiếu
```
