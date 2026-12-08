---
title: Studio
description: Bố cục màn hình Studio 3.1.0, canvas thu phóng, cột chỉnh sửa bốn tab và các thao tác chính.
---

# Studio

Studio là nơi soạn và sắp xếp slide. Ứng dụng mở vào đây mỗi lần khởi động.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Cây · Tệp · [Tên Phiên ✕] · ↶ ↷ │ + Thêm nội dung │ Điều khiển · Đồng bộ · │
│                                 │                 │ Điện thoại · Cài đặt … │
├───────────────┬─────────────────────────────────┬────────────────────────┤
│ Lệnh theo     │ Thanh chọn lớp: Căn · Thứ tự ·   │ Slide │ Lớp │ Định dạng │
│ slide / nhóm  │ Nhóm · Nhân bản · Xoá           │ │ Hoạt cảnh            │
│               │                                 │                        │
│ Cây Nhóm      │            CANVAS               │   Bảng chỉnh sửa       │
│ & Slide       │                                 │   theo tab đang chọn   │
│               │ Thu phóng · Chọn/Tay · Ngoài khung│                      │
└───────────────┴─────────────────────────────────┴────────────────────────┘
```

## Thanh tiêu đề

| Vùng | Nút |
|---|---|
| Trái | Ẩn/hiện cây slide · menu **Tệp** (Lưu vào Thư viện Mẫu, Áp dụng Mẫu) · huy hiệu Phiên đang mở · **Hoàn tác** (Ctrl+Z) · **Làm lại** (Ctrl+Shift+Z) |
| Giữa | **+ Thêm nội dung**: mở ngăn kéo sinh slide từ Kinh Thánh, nhập hàng loạt, PowerPoint, gói Nhóm |
| Phải | **Điều khiển** · **Đồng bộ** (khi đang chiếu) · **Điều khiển từ xa** (có số thiết bị chờ duyệt) · **Cài đặt** · **Quay lại Reader** · Trung tâm Phiên · bật/tắt hoạt cảnh toàn cục · đổi giao diện |

Nút hoạt cảnh toàn cục tắt hoạt cảnh lớp trên mọi Màn hình xuất, thắng cài đặt riêng của từng màn. Dùng khi máy chiếu bị giật.

## Cột trái: cây slide

Cây hiện các Nhóm và slide bên trong, mục **Chưa vào nhóm nào** ở cuối. Phía trên cây là thanh lệnh đổi theo thứ bạn chọn: chọn slide thì có tách, gộp, nhân bản, thêm vào nhóm, xoá; chọn Nhóm thì có đổi tên, khoá, kịch bản chạy, xuất gói, sinh lại. Chi tiết ở [Nhóm & Khoá Nhóm](/guide/groups).

Hai lệnh tạo slide nhanh: **Slide có bố cục** (tiêu đề và nội dung theo bố cục chung) và **Slide trống**.

Chọn theo quy ước chung của ứng dụng: bấm để chọn một, Ctrl để thêm bớt, Shift để chọn một khoảng. Kéo một mục đang trong vùng chọn là kéo cả khối.

**Xem Danh sách phẳng (thứ tự thật)** hiện đúng thứ tự Tiếp/Trước sẽ đi qua. **Kiểm tra toàn bộ** đo lại mọi slide và đánh dấu slide còn tràn chữ.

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
| **Hoạt cảnh** | Hoạt cảnh Vào/Ra, hiệu ứng của lớp, thứ tự chạy các bước |

Tab Định dạng chỉ dùng được khi có lớp được chọn. Chọn nhiều lớp thì sửa chung trong một bảng; ô hiện **Nhiều giá trị** nghĩa là các lớp đang khác nhau, sửa ô đó là áp cho tất cả.

Xem chi tiết: [Lớp & Định dạng](/guide/slides), [Hoạt cảnh & Chuyển cảnh](/guide/animation), [Nền động](/guide/backgrounds).

## Bản nháp và Đồng bộ

Khi chưa trình chiếu, mọi chỉnh sửa trong Studio đi thẳng vào Phiên. Khi đang chiếu, màn hình đọc **bản đang chiếu**, còn Studio là bản nháp: bạn sửa thoải mái mà hội chúng không thấy gì thay đổi. Nút **Đồng bộ** hiện chấm báo khi có thay đổi chưa đưa lên; bấm để đưa bản nháp lên mọi màn hình. Cửa sổ Điều khiển có cùng nút đó.
