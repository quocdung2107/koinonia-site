---
title: Điều khiển bằng điện thoại
description: Bật máy chủ nội bộ, kết nối điện thoại bằng QR và PIN, duyệt thiết bị, vai trò và chế độ chỉ xem.
---

# Điều khiển bằng điện thoại

Mục sư, người hát dẫn, người phiên dịch bấm slide từ điện thoại của mình, trong đúng phạm vi bạn cho phép. Điện thoại không cần cài ứng dụng, chỉ cần trình duyệt và chung mạng Wi-Fi với máy tính. Không cần Internet.

## Bật máy chủ

Trên thanh tiêu đề Studio, bấm **Điều khiển từ xa**, rồi **Bật server**. Bảng hiện **Mã PIN**, **Địa chỉ IP** và mã QR.

Nếu báo không bật được, cổng 8770 có thể đang bị chương trình khác dùng. Nếu báo không tìm thấy địa chỉ IP mạng LAN, kiểm tra máy tính đã kết nối Wi-Fi hoặc mạng dây.

## Kết nối điện thoại

Quét QR bằng camera (hoặc gõ địa chỉ IP vào trình duyệt), nhập PIN. Điện thoại có hai lựa chọn cho mỗi Màn hình xuất:

- **Xin quyền**: gửi yêu cầu cho người vận hành duyệt.
- **Xem toàn màn hình**: chỉ xem, ai có PIN cũng dùng được, không cần duyệt. Hợp cho ban hát hoặc người phiên dịch cần nhìn màn chiếu.

Màn hình điện thoại được giữ sáng trong lúc kết nối. Slide hiện trên điện thoại được vẽ bằng chính bộ máy của màn chiếu, kể cả hoạt cảnh theo bước, ảnh và video trong slide; phông chữ được đổi sang bộ tương thích để chữ xuống dòng sát với màn chiếu. Nền động mặc định là khung tĩnh, bật nút **Nền động** nếu muốn xem chuyển động.

## Duyệt thiết bị

Yêu cầu mới hiện ở mục **Đang chờ duyệt**, và nút Điều khiển từ xa trên Studio có số đếm. Chọn **Vai trò** cho thiết bị rồi bấm **Duyệt**. Nếu Màn hình xuất tương ứng chưa mở, ứng dụng hỏi có **Mở Màn hình xuất** ngay không. **Thu hồi** để ngắt quyền một thiết bị.

## Vai trò

**Quản lý vai trò** định nghĩa ai được làm gì:

| Thiết lập | Lựa chọn |
|---|---|
| **Áp dụng cho màn hình** | Màn hình chính hoặc một màn phụ |
| **Quyền được phép** | Tiến/Lùi · Về đầu/Đến cuối · Ẩn màn hình · Bật/tắt overlay · Theo màn hình chính |
| **Giới hạn trong Nhóm** | Chỉ đi lại trong một Nhóm, hoặc toàn bộ danh sách phát |

Ví dụ: vai trò "Mục sư" trên Màn hình chính, chỉ Tiến/Lùi, giới hạn trong Nhóm "Bài giảng". Vai trò "Ban hát" trên màn "Ban hát", Tiến/Lùi và Về đầu/Đến cuối, giới hạn trong Nhóm "Thánh ca".

Giới hạn trong Nhóm: bấm Tiến/Lùi chỉ đi trong nhóm, tới biên thì dừng; đang ở ngoài nhóm thì Tiến nhảy về đầu nhóm. Bên trong nhóm, mỗi lần bấm là sang slide kế (không đi từng bước hoạt cảnh). Nếu nhóm bị xoá hoặc rỗng, nút Tiến/Lùi trên điện thoại bị khoá kèm dải cảnh báo; sửa vai trò trỏ sang nhóm khác là điện thoại tự hết cảnh báo.

Máy tính luôn kiểm tra lại mọi lệnh từ điện thoại theo vai trò; điện thoại chỉ làm mờ nút cho dễ nhìn. Vai trò lưu trong Phiên.

## Nhiều điện thoại

Mỗi điện thoại điều khiển một màn theo vai trò của nó; màn phụ chạy độc lập với màn chính. Hai người bấm gần như cùng lúc trên cùng một màn thì lệnh đến sau bị từ chối để tránh nhảy hai slide; chỉ cần bấm lại.

Nếu Koinonia trên máy tính gặp sự cố, mọi điện thoại nhận báo mất kết nối ngay thay vì treo.

## Chưa hỗ trợ

Điện thoại chưa điều khiển được đồng hồ, Dừng khẩn cấp và kịch bản Nhóm.
