---
title: Nền động
description: Cảnh nền chuyển động vẽ bằng GPU, hoạt hình Lottie, mẫu theo mùa lễ, đổi theo bước và gói mẫu JSON.
---

# Nền động

Nền động là cảnh chuyển động liên tục phía sau chữ: bầu trời sao, cực quang, ánh nến, mặt nước, tuyết rơi. Cảnh được vẽ bằng GPU theo thời gian thực, không phải video, nên nhẹ, không lặp đoạn và chạy liền mạch giữa các slide cùng cảnh.

## Mở hộp Nền động

Ở tab Soạn, cột phải, tab **Slide**, mục **Nền** có nút **Tuỳ chỉnh nền động…**. Hộp thoại có hai tab:

- **Cảnh**: danh sách cảnh đang dùng (tối đa ba cảnh chồng nhau, vẽ từ trên xuống) và tham số của cảnh đang chọn.
- **Mẫu**: mẫu dựng sẵn và mẫu bạn đã lưu.

Khung xem trước dùng đúng slide đang sửa. Nếu chữ khó đọc trên nền, hộp báo tỉ lệ tương phản và gợi ý **Thêm lớp phủ tối 40%**. **Áp cho N slide đang chọn** đặt cùng nền cho nhiều slide.

## Cảnh có sẵn

| Nhóm | Cảnh |
|---|---|
| Ánh sáng | Tia sáng, Tia sáng từ ảnh nền, Ánh nến |
| Vũ trụ | Bầu trời sao, Tinh vân, Thiên hà, Cực quang |
| Nước | Mặt nước gợn sóng, Phản chiếu mặt nước, Giọt nước trên kính |
| Thời tiết, thiên nhiên | Sương mù, Hạt rơi (tuyết, lá, cánh hoa, mưa, đom đóm, bụi sáng, pháo giấy, đốm sáng, ảnh tự chọn), Gió lay |
| Trừu tượng | Dải màu chuyển động, Ghim biến dạng |
| Hoạt hình | Hoạt hình Lottie |

Mỗi cảnh có tham số riêng (màu, mật độ, tốc độ, độ sáng, góc…) và chế độ hoà trộn. **Đổi ngẫu nhiên** tạo một biến thể khác của cùng cảnh.

**Gió lay** và **Ghim biến dạng** làm ảnh nền chuyển động: bấm đúp lên ảnh để thêm ghim; ghim cố định giữ phần ảnh đứng yên, ghim lắc hoặc nhấp nhô kéo phần ảnh quanh nó.

**Hoạt hình Lottie** nhận file `.lottie` hoặc `.lottie.json`.

## Mẫu dựng sẵn

Giáng Sinh, Phục Sinh, Lễ Ngũ Tuần, Mùa xuân, Mùa thu, Đêm thờ phượng, Cầu nguyện, Thiên hà, Cực quang, Mưa, Biển lặng, Đốm sáng. Chỉnh xong một cảnh ưng ý thì **Lưu làm mẫu**.

## Đổi nền theo bước

Nền động có thể đổi tham số khi người vận hành bấm Tiếp. Chọn một bước Build trong hộp, chỉnh tham số; khi tới bước đó cảnh chuyển mượt sang giá trị mới trong khoảng thời gian bạn đặt. Ví dụ: bầu trời sáng dần khi câu Kinh Thánh cuối hiện ra.

## Nền động trong chủ đề và trong lớp

Chủ đề cũng mang được nền động: slide được áp chủ đề nhận luôn cảnh nền. Một lớp ảnh có thể chứa cảnh riêng (**Cảnh trong lớp**), chạy trong khung của lớp đó khi trình chiếu.

## Gói mẫu

**Xuất gói…** lưu các mẫu thành file JSON (tối đa 1 MB) để gửi cho người khác; **Nhập gói…** nạp gói nhận được. Gói chỉ chứa dữ liệu tham số; hoạt hình Lottie và ảnh từ đường dẫn trên máy không đi kèm gói. Mẫu và gói lưu theo máy, không đi theo file Phiên.

## Hiệu năng

**Cài đặt Phiên → Cài đặt mặc định → Nền động → Chất lượng trên máy này**:

| Mức | Khi nào dùng |
|---|---|
| Tự động | Mặc định; tự hạ chất lượng khi máy chậm và nâng lại khi rảnh |
| Cao | Máy có card đồ hoạ tốt |
| Tiết kiệm | Máy văn phòng, máy cũ |
| Tắt | Chỉ hiện khung tĩnh |

**Hiện bảng đo hiệu năng trên màn hình chiếu** giúp kiểm tra máy chiếu thật trước buổi nhóm; nhớ tắt khi chiếu.

Trên điện thoại, nền động mặc định hiện khung tĩnh để tiết kiệm pin; người xem bật nút **Nền động** nếu muốn.

Ảnh và file Lottie trong cảnh được tham chiếu theo đường dẫn trên máy, nên khi mang Phiên sang máy khác cần chép kèm các file đó.
