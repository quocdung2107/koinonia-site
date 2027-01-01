---
title: Hoạt cảnh & Chuyển cảnh
description: Hoạt cảnh Vào/Ra theo bước, hiệu ứng lớp, thứ tự chạy, chuyển cảnh slide và hành động tự động.
---

# Hoạt cảnh & Chuyển cảnh

Koinonia chia chuyển động thành ba tầng, mỗi tầng một chỗ chỉnh:

| Tầng | Câu hỏi | Chỉnh ở |
|---|---|---|
| Hoạt cảnh lớp | Lớp này xuất hiện, biến mất và chuyển động thế nào? | Tab **Hoạt cảnh** |
| Chuyển cảnh | Slide này thay slide trước ra sao? | Tab **Slide → Chuyển cảnh slide** |
| Tự động | Không ai bấm thì điều gì xảy ra? | Tab **Slide → Tự động** |

Mọi hoạt cảnh chạy trên màn hình chiếu và điện thoại, kể cả khi Windows đang tắt hiệu ứng chuyển động. Có thể tắt cho một màn (**Cài đặt Phiên → Màn hình chiếu**) hoặc cho tất cả (⋯ **→ Tắt hoạt cảnh** trong cửa sổ Điều khiển). Phần soạn hoạt cảnh có ở chế độ **Đầy đủ**.

## Hoạt cảnh của lớp

Chọn một hay nhiều lớp, mở tab **Hoạt cảnh**.

**Vào và Ra.** Kiểu, hướng, thời lượng, độ trễ. **Khoảng trượt** quyết định lớp bay từ bao xa; nút **Từ ngoài khung** tính sẵn khoảng để lớp bay vào từ ngoài mép slide. Trên canvas, bóng mờ nét đứt cho thấy vị trí bắt đầu Vào và kết thúc Ra.

**Hiệu ứng của lớp.** Thêm nhiều hiệu ứng cho cùng một lớp, mỗi hiệu ứng chạy cùng lúc Vào, sau khi Vào xong, hoặc theo một bước trong thứ tự chạy:

| Hiệu ứng | Ví dụ |
|---|---|
| **Nhấn mạnh** | Nhịp, Phóng to/thu nhỏ, Xoay, Lắc lư, Trong suốt, Đổi màu, Nháy đậm |
| **Đường đi** | Thẳng, cung, vòng; hoặc vẽ đường bằng chuột ngay trên canvas |
| **Dao động** | Trôi, lắc, quỹ đạo liên tục khi lớp đang hiện |
| **Hạt rơi** | Tuyết, lá, cánh hoa… rơi từ một lớp hình |

Hiệu ứng có thời lượng, số lần lặp (hoặc lặp tới khi rời slide) và tự đảo chiều. Mẫu đã chỉnh lưu được để dùng lại.

## Thứ tự chạy

Danh sách **Thứ tự chạy** liệt kê các dòng Hiện, Ẩn và hiệu ứng của mọi lớp trên slide. Mỗi dòng có kiểu kích hoạt:

- **Bước**: chờ người vận hành bấm Tiếp.
- **Đồng thời**: chạy cùng dòng trước.
- **Theo sau**: chạy khi dòng trước xong.

Đưa dòng lên, xuống để đổi thứ tự, chèn **+ Chờ** để thêm khoảng nghỉ. **Xem trước** chạy thử ngay ở tab Soạn. Dòng của lớp đang chọn được tô sáng.

Khi chiếu, mỗi Màn hình chiếu nhớ bước đang dở của từng slide. Rời slide giữa chừng rồi quay lại thì chạy tiếp từ bước đó; cửa sổ Điều khiển hiện dấu `n/N` và nút **Chạy lại từ đầu**.

## Chuyển cảnh slide

Sáu kiểu: **Cắt thẳng**, **Mờ chéo**, **Qua màu**, **Trượt**, **Quét**, **Phóng to**, kèm hướng, thời lượng và màu (với Qua màu). **Lớp cũ vẫn chạy hoạt cảnh ra riêng** cho phép hoạt cảnh Ra của từng lớp chạy cùng lúc với chuyển cảnh.

Chuyển cảnh mặc định của cả Phiên đặt ở **Cài đặt Phiên → Cài đặt mặc định → Chuyển slide của Phiên**; Phiên mới dùng **Chuyển ngay**; slide không tự chọn sẽ theo mặc định đó. **Áp cho N slide đang chọn** đặt cùng lúc cho nhiều slide.

## Tự động

Mục **Tự động** gồm các hành động dạng *điều kiện → hành động*. Điều kiện là **Sau N giây**, **Khi đồng hồ hết** hoặc **Khi video hết**. Hành động là **Tiếp**, **Tới slide…**, **Về đầu**, **Dừng tự động**, **Đồng hồ bắt đầu** hoặc **Âm thanh** (phát, dừng ngay, giảm dần rồi dừng một clip, kèm âm lượng và thời gian fade).

Các hành động "Sau N giây" chạy nối tiếp nhau thành chuỗi. **Bắt đầu** chọn **Tự động khi vào slide** hoặc **Thủ công** (người vận hành bấm **Bắt đầu tự động** trên cửa sổ Điều khiển). Bấm Tiếp tay sẽ huỷ chuỗi đang chờ; Ẩn hình Màn hình chính tạm dừng tự động. Nút Xoá **Tất cả** (Esc) trên cửa sổ Điều khiển dừng cả tự động và đồng hồ.

Đồng hồ dùng cho hành động tự động được tạo ở **Cài đặt Phiên → Cài đặt mặc định → Đồng hồ của Phiên**, và hiện ở cột Nguồn của cửa sổ Điều khiển.

Muốn cả một bài hát chạy theo nhạc, dùng [Kịch bản chạy theo Nhóm](/guide/group-playback) thay vì đặt tự động cho từng slide.
