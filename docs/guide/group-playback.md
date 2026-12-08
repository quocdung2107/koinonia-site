---
title: Kịch bản chạy theo Nhóm
description: Chạy một Nhóm slide theo bước hoặc theo nhạc, vùng lặp, liên kết trên slide và điều khiển kịch bản khi trình chiếu.
---

# Kịch bản chạy theo Nhóm

Kịch bản biến một Nhóm thành một tiết mục tự chạy. Bài hát có điệp khúc lặp lại, phần nhạc dạo có slide đổi theo nhịp, chuỗi thông báo chạy vòng trước giờ nhóm: tất cả đặt một lần trong kịch bản, lúc chiếu người vận hành chỉ cần bấm **Chạy**.

Kịch bản là của Nhóm, không thay cho tự động từng slide. Khi kịch bản đang chạy, hành động tự động kiểu điều hướng của từng slide được bỏ qua để hai bên không giành nhau.

## Tạo kịch bản

Chọn Nhóm trong cây slide, bấm **Tạo kịch bản chạy…**.

**Bước.** Cột trái là các slide của nhóm. Bấm một slide để thêm bước ngay sau bước đang chọn; một slide xuất hiện bao nhiêu lần cũng được, phù hợp cho điệp khúc. **Thêm tất cả theo thứ tự** tạo nhanh danh sách. Mỗi bước có **Bước Build** (dừng ở bước hoạt cảnh nào của slide) và **Giữ** (số giây; để trống nghĩa là chờ người vận hành bấm Tiếp). Bước nhân bản, đưa lên, xuống, xoá được; Shift + bấm chọn một dải bước.

**Vùng lặp.** Chọn một dải bước, **Tạo vùng lặp**. Đặt **Số lượt**, hoặc **Lặp tới khi bấm Thoát vòng**. Khi thoát, chọn **hết lượt đang chạy** hay **ngay lập tức**. Các vùng lặp không được chồng lên nhau.

**Bắt đầu.** **Khi bấm Chạy / bấm liên kết**, hoặc **Tự chạy khi vào nhóm**.

**Khi hết.** **Dừng ở slide cuối**, **Chạy lại từ đầu**, **Sang nhóm kế**, **Về slide đã gọi (danh sách)**, hoặc **Sang nhóm** cụ thể.

## Nhạc làm đồng hồ

Mục **Đồng hồ** có hai chế độ:

- **Theo bước**: mỗi bước giữ N giây hoặc chờ Tiếp.
- **Theo nhạc**: chọn một file nhạc, mỗi bước gắn một mốc thời gian trong bài. Slide đổi đúng theo nhạc.

Đánh mốc nhanh: bấm **Nghe** (hoặc Space), mỗi khi tới chỗ cần đổi slide thì bấm **M** hoặc **Đánh mốc**; mốc được ghi cho bước đang chọn và tự sang bước kế. **Nghe từ trước mốc này 1,5 giây** để kiểm lại từng mốc, **Xếp theo mốc nhạc** để sắp lại. Đặt âm lượng và thời gian nhỏ dần khi dừng.

Âm thanh được giải mã trọn và lên lịch trước, nên slide bám nhạc chính xác ngay cả khi máy bận. **Bù trễ máy này (ms)** đẩy slide sớm hơn mốc một chút để bù thời gian máy chiếu hiện hình; giá trị lưu theo máy, không theo Phiên.

## Liên kết trên slide

Một lớp chữ có thể mang **Liên kết khi chiếu**: chọn **Chạy nhóm** và Nhóm đích, chọn sau khi chạy xong thì **Về slide này** hay đi tiếp. Cách dùng điển hình là slide "Danh sách bài hát": mỗi dòng tên bài trỏ tới Nhóm của bài đó. Bấm tên bài, kịch bản của bài chạy qua các vòng điệp khúc, xong quay về danh sách.

Ai được bấm liên kết đặt ở dải kịch bản trên cửa sổ Điều khiển:

- **Bấm trên Output**: bấm ngay trên Màn hình chính như trong PowerPoint.
- **Chỉ Controller**: chỉ cửa sổ Điều khiển chạy được liên kết; bấm trên màn chiếu là Tiếp như thường.

## Điều khiển khi trình chiếu

Cửa sổ Điều khiển có dải **Kịch bản** hiện bước hiện tại `Bước n/N`, lượt lặp, thanh thời gian của nhạc.

| Nút | Tác dụng |
|---|---|
| **Chạy** / **Chọn nhóm có kịch bản…** | Bắt đầu kịch bản |
| **Tạm dừng** / **Tiếp tục** | Dừng tạm cả nhạc và slide |
| **Thoát vòng** / **Thoát ngay** | Ra khỏi vùng lặp theo cách đã đặt, hoặc ngay |
| **Lùi / Tới N giây**, bấm vào thanh | Tua nhạc, slide đi theo; phím ← → tua 5 giây |
| **Bám lại nhạc** | Đưa slide khớp lại vị trí nhạc |
| **Dừng kịch bản** | Kết thúc |

Liên kết trên slide đang chiếu cũng liệt kê ở đây để bấm từ cửa sổ Điều khiển. Dòng **Lệch** cho biết độ trễ thực tế giữa mốc nhạc và lúc slide được đẩy đi, để bạn chỉnh bù trễ. Nút ⛔ (dừng trình chiếu) tắt mọi Màn hình xuất và dừng kịch bản.

Điện thoại xem được kịch bản đang chạy nhưng chưa điều khiển được kịch bản.

## Mang sang máy khác

Kịch bản lưu trong Phiên và đi theo `.kon`. Muốn gửi riêng một bài, xuất Nhóm ra gói `.kgroup` và chọn nhúng file nhạc.
