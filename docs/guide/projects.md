---
title: Phiên
description: Mỗi buổi nhóm là một Phiên. Cách tạo, mở, gửi sang máy khác, khôi phục và dùng Khuôn cho những buổi nhóm giống nhau.
---

# Phiên

Mỗi buổi nhóm là một Phiên. Trong đó có slide, các Nhóm, màn hình chiếu, lớp phủ và mọi thiết lập của buổi hôm ấy. Mỗi tuần bạn tạo một Phiên mới, Phiên cũ vẫn còn để mở lại.

Koinonia tự lưu trong lúc bạn làm. Nhìn tên ở thanh trên cùng để biết mình đang ở Phiên nào.

## Thư viện Phiên

Tab **Thư viện Phiên** có sáu mục:

| Mục | Trong đó có |
|---|---|
| **Phiên** | Các buổi nhóm trên máy này |
| **Bộ sưu tập** | Bài hát của hội thánh, kèm hợp âm. Xem [Bài hát](/guide/songs) |
| **Bài hát chia sẻ** | Bài các hội thánh khác đã chia sẻ (chế độ Đầy đủ) |
| **Slide đã lưu** | Những Nhóm slide bạn giữ lại để dùng tiếp. Xem [Slide đã lưu](/guide/model-library) |
| **Thư viện Nhạc** | Nhóm slide chạy theo nhạc |
| **Khuôn Phiên** | Thiết lập có sẵn để tạo Phiên mới |

## Tạo và mở

Gõ tên vào ô *Tên Phiên mới…*, chọn một Khuôn nếu muốn, rồi bấm **Tạo Phiên**. Nên đặt tên theo ngày cho dễ tìm, ví dụ "Chúa Nhật 10/01".

Muốn mở Phiên cũ thì bấm **Mở để soạn** ở dòng của nó. Cần đổi nhanh giữa vài Phiên, bấm tên Phiên ở thanh trên cùng rồi chọn trong năm Phiên gần nhất. Mở Phiên khác sẽ tắt mọi màn chiếu, nên nếu đang chiếu thì ứng dụng hỏi lại trước.

**Xem nhanh** cho biết trong Phiên có gì mà không phải mở nó ra.

## Khuôn Phiên {#khuon-phien-tho-phuong}

Khuôn giữ sẵn chủ đề, bố cục, kiểu chuyển slide và các màn hình chiếu, để tuần nào cũng khỏi chỉnh lại. Koinonia có ba Khuôn: **Lễ Giáng Sinh**, **Lễ Phục Sinh** và **Thờ phượng Chúa nhật**.

Để làm Khuôn cho hội thánh mình, chỉnh một Phiên cho vừa ý, rồi vào **Thư viện Phiên** bấm **Lưu làm Khuôn** ở dòng của Phiên đó.

Khuôn không mang theo slide. Nếu chọn **Kèm nội dung**, nó chép thêm những Nhóm bạn đã lấy ra từ **Slide đã lưu**, còn Nhóm tự tạo trong Phiên thì không.

::: warning Lớp phủ và Luồng màn hình không theo Khuôn
Ở bản 3.4.0, Phiên tạo từ Khuôn không có logo, đồng hồ hay chữ chạy của Phiên gốc, và cũng không có Luồng màn hình. Muốn giữ cả hai, hãy chép nguyên Phiên tuần trước như dưới đây.
:::

### Chép nguyên một Phiên

1. Ở dòng của Phiên tuần trước, bấm **Xuất** để lưu ra tệp `.kon`.
2. Bấm **Nhập Phiên (.kon)** và chọn chính tệp đó. Bạn có một Phiên mới giống hệt, kể cả lớp phủ.
3. Đổi tên Phiên mới, xoá slide cũ rồi làm tiếp.

Tuần sau xuất lại từ Phiên mới nhất. Một tệp `.kon` chỉ nhập được một lần trên mỗi máy.

## Gửi sang máy khác {#xuat-va-nhap-kon}

**Xuất** gói cả Phiên vào một tệp `.kon`, kèm ảnh, video và thiết kế đang dùng. Chép sang máy kia rồi bấm **Nhập Phiên (.kon)**, hoặc trên Windows chỉ cần nhấp đúp vào tệp.

Hai máy đã ghép với nhau thì bấm **Gửi sang máy khác** ở dòng của Phiên, khỏi cần USB. Cách ghép nằm ở trang [Bài hát](/guide/songs#dung-chung-giua-cac-may).

Chỉ muốn gửi vài Nhóm thì dùng [gói `.kgroup`](/guide/groups#goi-nhom-kgroup).

## Bản sao lưu

Khi bạn đang làm, cứ khoảng mười phút Koinonia giữ lại một bản, mỗi Phiên có tối đa mười bản gần nhất. Lỡ tay xoá nhầm thì bấm **Bản sao lưu** ở dòng của Phiên, chọn thời điểm rồi bấm **Khôi phục**. Bạn nhận được một Phiên mới, Phiên đang có vẫn để nguyên.

## Xoá

Xoá Phiên là mất hẳn. Hộp thoại cho biết trong Phiên có bao nhiêu Nhóm, bao nhiêu slide, và cho bạn bấm **Lưu vào mục Slide đã lưu trước khi xoá**. Gõ lại đúng tên Phiên thì nút xoá mới bấm được.
