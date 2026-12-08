---
title: Phiên Thờ Phượng
description: Tạo, mở, xuất, nhập và xoá Phiên Thờ Phượng; Khuôn cho cấu trúc buổi nhóm lặp lại.
---

# Phiên Thờ Phượng

Một Phiên Thờ Phượng là một file `.kproj` chứa trọn một buổi nhóm: slide, Nhóm và Khoá Nhóm, kịch bản chạy, Màn hình xuất, Luồng màn hình, Lớp phủ, vai trò điện thoại và phân đoạn của cửa sổ Điều khiển. Mỗi tuần một Phiên mới; Phiên cũ vẫn còn để mở lại.

Khi chưa mở Phiên nào, Studio làm việc trên **Danh sách cục bộ**, một vùng nháp không có Lớp phủ, không xuất file được và không sinh slide từ nội dung. Luôn làm việc trong một Phiên.

## Trung tâm Phiên Thờ Phượng

Mở bằng biểu tượng Phiên trên thanh tiêu đề Studio, hoặc **Menu → Phiên (Project Hub)**. Trang có bốn tab: **Phiên Thờ Phượng**, **Thư viện Mẫu**, **Bộ sưu tập**, **Khuôn Phiên Thờ Phượng**.

## Tạo và mở

Gõ tên vào ô *Tên Phiên Thờ Phượng mới…* (nên đặt theo ngày), chọn Khuôn nếu có, bấm **Tạo Phiên Thờ Phượng**. Trên dòng của Phiên, bấm **Mở trong Trình Chiếu**. Studio hiện huy hiệu tên Phiên trên thanh tiêu đề; nút ✕ trên huy hiệu đóng Phiên.

**Xem nhanh** cho biết số slide, Nhóm, Màn hình xuất và Lớp phủ của một Phiên mà không cần mở nó, tức là không đóng Phiên đang làm.

## Xuất và nhập `.kon`

**Xuất** đóng gói Phiên thành file `.kon`, nhúng cả ảnh và video để máy nhận mở ra đầy đủ. Bộ thiết kế mà Phiên dùng cũng đi theo gói.

Nhập bằng **Nhập Phiên Thờ Phượng (.kon)**, hoặc nhấp đúp file `.kon` trên Windows: ứng dụng tự mở (hoặc bật lên nếu đang chạy) và thêm Phiên vào danh sách. Koinonia nhận ra file trùng theo nội dung, không theo tên, nên nhập lại cùng một file sẽ không tạo bản thứ hai.

Muốn chuyển chỉ vài Nhóm thay vì cả Phiên, dùng gói `.kgroup`. Xem [Nhóm & Khoá Nhóm](/guide/groups#goi-nhom-kgroup).

## Xoá

Xoá một Phiên là xoá vĩnh viễn mọi nội dung bên trong. Hộp thoại cho biết Phiên có bao nhiêu Nhóm và slide, mời **Lưu vào Thư viện Mẫu trước khi xóa**, và chỉ cho xoá khi bạn gõ lại đúng tên Phiên. Phiên đang mở sẽ được đóng trước khi xoá.

## Khuôn Phiên Thờ Phượng

Khuôn lưu cấu trúc của một buổi nhóm (Nhóm, Màn hình xuất, Lớp phủ) để tạo Phiên mới có sẵn khung. Trên dòng một Phiên đã dựng ưng ý, bấm **Lưu làm Khuôn**. Lúc tạo Phiên mới, chọn Khuôn ở ô bên cạnh tên.

Khuôn là khung của cả buổi; Mẫu trong Thư viện là một khối nội dung (một bài hát, một bộ thông báo). Xoá Khuôn không ảnh hưởng các Phiên đã tạo từ nó.
