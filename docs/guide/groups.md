---
title: Nhóm & Khoá Nhóm
description: Tổ chức buổi nhóm bằng Nhóm, năm khoá độc lập chống xô lệch, khoá Nhóm cho một Màn hình xuất và gói .kgroup.
---

# Nhóm & Khoá Nhóm

Nhóm là tập slide có tên trong cây slide của Studio: "Thánh ca mở đầu", "Kinh Thánh", "Bài giảng", "Thông báo". Nhóm là đơn vị để sắp xếp, khoá, lưu làm Mẫu, gắn kịch bản chạy và đóng gói chuyển máy. Slide chưa thuộc nhóm nào nằm ở mục **Chưa vào nhóm nào**.

Nhóm là cách sắp xếp; **Danh sách phát** là thứ tự chiếu thật. Hai thứ thường trùng nhau nhưng không bắt buộc. **Xem Danh sách phẳng (thứ tự thật)** luôn cho câu trả lời chính xác.

## Thao tác

Chọn một Nhóm, thanh lệnh phía trên cây hiện các lệnh cho Nhóm đó.

| Việc | Lệnh |
|---|---|
| Tạo, đổi tên, nhân bản, gộp | **Tạo nhóm mới**, **Đổi tên**, **Nhân bản Nhóm**, **Gộp với nhóm khác** |
| Thêm, bỏ slide | Kéo thả slide vào nhóm, **Thêm vào nhóm khác**, **Bỏ khỏi nhóm này** |
| Ẩn cả nhóm khỏi danh sách phát | **Ẩn/hiện cả nhóm** |
| Gom slide của nhóm đang nằm rải rác về liền nhau | **Nhóm lại** |
| Bỏ nhóm, giữ slide | **Bỏ nhóm (giữ câu)** |
| Xoá nhóm cùng slide | **Xóa nhóm (kèm câu)**, không hoàn tác được |
| Chọn nhanh slide trong nhóm | **Chọn tất cả**, **Chọn chẵn**, **Chọn lẻ** (ví dụ để tô hai màu cho đọc đối đáp) |
| Sinh lại từ nguồn | **Sửa lời & sinh lại**, **Sửa & sinh lại**, **Sinh lại từ Sổ tay** |
| Kịch bản chạy | **Tạo kịch bản chạy…** / **Sửa kịch bản chạy…**, xem [Kịch bản chạy theo Nhóm](/guide/group-playback) |
| Đóng gói | **Xuất gói nhóm (.kgroup)…** |

## Năm khoá độc lập

Mở bảng **Khóa (Lock)** từ thanh lệnh khi chọn một Nhóm. Năm khoá cộng dồn, không khoá nào tự kéo theo khoá khác:

| Khoá | Ngăn |
|---|---|
| **Thứ tự** | Đảo thứ tự tương đối của các slide trong nhóm |
| **Khối liền kề** | Slide khác chen vào giữa nhóm |
| **Thành viên** | Thêm, bớt hoặc xoá slide của nhóm |
| **Tỉ lệ khung hình** | Đưa vào nhóm slide khác tỉ lệ khung với các slide đang có |
| **Màn hình xuất** | Gắn cả nhóm vào một Màn hình xuất cụ thể (xem dưới) |

Thao tác vi phạm khoá bị chặn bằng hộp thoại **Bị chặn bởi Khóa Nhóm**, nêu rõ khoá nào chặn. Mọi thay đổi cấu trúc đều qua cùng một bộ kiểm tra, dù bạn kéo thả, xoá hay thêm slide.

Hai trợ giúp: bật **Khối liền kề** khi slide đang rải rác thì ứng dụng đề nghị **Gom & Khoá**; bật **Màn hình xuất** thì ứng dụng đề nghị **Bật cả 3** (kèm Khối liền kề và Tỉ lệ khung) hoặc **Chỉ bật Khóa Màn hình xuất**. Khi thứ tự thật đã lệch so với khoá, cảnh báo kèm nút **Sửa trình tự theo Nhóm**.

Các thao tác khoá chưa gộp thành một bước Hoàn tác duy nhất.

## Khoá cho một Màn hình xuất

Khoá Nhóm vào Màn hình xuất "Song ngữ" thì:

- các slide đó rời khỏi danh sách phát của Màn hình chính, bấm Tiếp ở màn chính không đi qua chúng;
- chúng chỉ hiện trong khối **Đã khóa cho Màn hình xuất này** khi điều khiển màn "Song ngữ".

```
Màn hình chính đi qua:   1 → 2 → 4 → 6 → 7
Màn "Song ngữ" thấy:     [đã khoá: 3, 5] + [slide thường]
```

Dùng cho phụ đề song ngữ hoặc nội dung riêng của màn ban hát. Khoá trả lời *slide này thuộc màn nào*; [Luồng màn hình](/guide/outputs#luong-man-hinh) trả lời *màn phụ làm gì khi màn chính ở slide X*. Cấu hình nhiều màn thường dùng cả hai.

## Gói nhóm `.kgroup`

**Xuất gói nhóm (.kgroup)…** đóng gói một hoặc nhiều Nhóm kèm slide, ảnh, video, kịch bản chạy, các Màn hình xuất mà nhóm dùng và luồng màn hình liên quan. Tuỳ chọn **Nhúng file nhạc vào gói** cho gói lớn hơn nhưng máy nhận không phải chọn lại nhạc; không nhúng thì đặt file mp3 cạnh gói, ứng dụng tự tìm.

Máy nhận vào **Thêm nội dung → Gói nhóm**, xem danh sách nhóm và trạng thái nhạc, ánh xạ từng Màn hình xuất trong gói sang một màn của Phiên (hoặc **Tạo Output mới**, hoặc **Bỏ qua**), rồi **Nhập**. Nhóm và slide được thêm vào cuối Phiên đang mở với định danh mới, liên kết giữa các nhóm được nối lại đúng. Nếu đang chiếu, bấm **Đồng bộ** để đưa lên màn hình.
