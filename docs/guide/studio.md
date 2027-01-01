---
title: Soạn
description: Tab Soạn của Koinonia 3.4.0, cây slide, canvas thu phóng, cột chỉnh sửa bốn tab và các thao tác chính.
---

# Soạn

Tab **Soạn** là nơi làm và sắp xếp slide. Ứng dụng mở vào đây mỗi lần khởi động.

![Tab Soạn: cây slide, canvas và cột chỉnh sửa](/images/3.4/vi/03-soan.webp)

## Thanh công cụ

| Vùng | Nút |
|---|---|
| Trái | Ẩn, hiện cây slide · menu **Tệp** (**Lưu vào mục Slide đã lưu**, **Áp dụng Mẫu**) · **Hoàn tác** (Ctrl+Z) · **Làm lại** (Ctrl+Shift+Z) |
| Giữa | **+ Thêm nội dung**: Kinh Thánh, Nhập hàng loạt, PowerPoint, Gói nhóm |
| Phải | **Điều khiển từ xa** (có số thiết bị chờ duyệt) · **Đồng bộ** khi đang chiếu · **?** (phím tắt, năm bước đầu tiên) · **Cài đặt Phiên** |

## Cột trái: cây slide

Cây hiện các Nhóm và slide bên trong, mục **Chưa vào nhóm nào** ở cuối. Hàng nút phía trên cây tác động lên thứ bạn đang chọn: thêm vào nhóm, dời lên xuống, ẩn hiện, xoá; các lệnh khác nằm trong ⋯. Chi tiết ở [Nhóm & Khoá Nhóm](/guide/groups).

Hai lệnh tạo slide nhanh ở cuối cột: **Slide có bố cục** và **Slide trống**.

Bấm để chọn một mục, Ctrl để thêm bớt, Shift để chọn một khoảng. Kéo một mục đang trong vùng chọn là kéo cả khối. Cắt, chép, dán slide hoặc cả Nhóm bằng Ctrl+X, Ctrl+C, Ctrl+V; cắt rồi dán là dời tới chỗ mới.

**Xem Danh sách phẳng (thứ tự thật)** hiện đúng thứ tự Tiếp, Trước sẽ đi qua. **Kiểm tra toàn bộ** đo lại mọi slide và đánh dấu slide còn tràn chữ.

## Canvas

Canvas hiện slide đang chọn đúng tỉ lệ khung. Bấm một lớp để chọn, kéo để di chuyển (đường gióng hiện khi gần mép hoặc tâm; giữ Alt để tắt), bấm đúp lớp chữ để sửa chữ tại chỗ.

| Thao tác | Cách làm |
|---|---|
| Thu phóng | Ctrl + cuộn, chụm touchpad, hoặc Ctrl + `=` / `−`; từ 10% tới 400% |
| Vừa khung | Ctrl + 0, hoặc nhấp đúp vùng nền ngoài slide |
| Dời khung | Cuộn (dọc), Shift + cuộn (ngang), công cụ **Tay** (H), giữ Space, hoặc chuột giữa |
| Về công cụ chọn | **Chọn** (V) |
| Vùng ngoài khung | **Ngoài khung** hiện mờ các lớp nằm ngoài slide, để đặt lớp chờ bay vào. Tắt để xem đúng như màn chiếu |

Lớp được chọn có tám tay nắm đổi cỡ và một tay nắm xoay; Shift giữ tỉ lệ khi đổi cỡ, xoay theo bước 15° khi xoay. Mỗi lần kéo là một bước Hoàn tác.

Thanh phía trên canvas tác động lên các lớp đang chọn: **Căn** (căn và phân bố đều), **Thứ tự** (đưa lên, đưa xuống), **Nhóm / Bỏ nhóm**, **Nhân bản**, **Xoá**, **Bỏ chọn**.

## Cột phải: bốn tab

| Tab | Nội dung |
|---|---|
| **Slide** | Tên, ghi chú, khung; bố cục và chủ đề của slide; nền (màu, ảnh, video, nền động); chuyển cảnh; tự động |
| **Lớp** | Danh sách lớp: thêm chữ, ảnh, video, hình; ẩn/hiện; khoá; đổi tên (nhấp đúp); chọn như ở canvas |
| **Định dạng** | Nội dung, chữ, tô và viền, vị trí và kích thước của lớp đang chọn |
| **Hoạt cảnh** | Hoạt cảnh Vào/Ra, hiệu ứng của lớp, thứ tự chạy các bước (chế độ Đầy đủ) |

Tab Định dạng chỉ dùng được khi có lớp được chọn. Chọn nhiều lớp thì sửa chung trong một bảng; ô hiện **Nhiều giá trị** nghĩa là các lớp đang khác nhau, sửa ô đó là áp cho tất cả.

Xem chi tiết: [Lớp & Định dạng](/guide/slides), [Hoạt cảnh & Chuyển cảnh](/guide/animation), [Nền động](/guide/backgrounds).

## Bản nháp và Đồng bộ

Khi đang chiếu, màn hình đọc **bản đang chiếu**, còn tab Soạn là bản nháp: bạn sửa thoải mái mà hội chúng không thấy gì thay đổi. Nút **Đồng bộ** hiện chấm báo khi có thay đổi chưa đưa lên; bấm để đưa bản nháp lên mọi màn hình. Cửa sổ Điều khiển có cùng nút đó.

Ở tab Soạn không phím nào đẩy slide lên màn chiếu, trừ **Ctrl+Enter** (chiếu slide đang chọn).

## Chép lớp và định dạng

- **Ctrl+C, Ctrl+V** với lớp: dán được sang slide khác. Đang chọn nhiều slide thì dán vào tất cả.
- **Sao chép định dạng** chép kiểu của lớp, hoặc của cả slide khi chưa chọn lớp; **Dán định dạng** áp vào thứ đang chọn.
- Phím mũi tên dịch lớp 1 px, giữ Shift để dịch 10 px.

Danh sách đầy đủ nằm ở nút **?** trên thanh công cụ.
