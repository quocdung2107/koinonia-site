---
title: Tổng quan giao diện
description: Các khu vực, cửa sổ và khái niệm cốt lõi của Koinonia Bible 3.1.0.
---

# Tổng quan giao diện

## Cửa sổ chính và bốn khu vực

Cửa sổ chính có thanh tiêu đề riêng với nút **Menu** để chuyển khu vực:

| Mục trong Menu | Khu vực |
|---|---|
| Đọc Kinh Thánh (Reader) | Khung đọc, tìm kiếm, câu đã chọn, ghi chú, chủ đề, Sổ tay |
| Trình chiếu (Studio) | Soạn và sắp xếp slide; nơi ứng dụng mở vào mỗi lần khởi động |
| Thiết kế bố cục & chủ đề | Thư viện bố cục, chủ đề và bộ thiết kế |
| Phiên (Project Hub) | Danh sách Phiên Thờ Phượng, Thư viện Mẫu, Bộ sưu tập, Khuôn |

Đóng cửa sổ chính là thoát hẳn ứng dụng: mọi Màn hình xuất, cửa sổ Điều khiển và tiến trình nền đều tắt theo.

## Các cửa sổ khi trình chiếu

| Cửa sổ | Ai dùng | Mở bằng |
|---|---|---|
| **Điều khiển** | Người vận hành | Nút **Điều khiển** trên thanh tiêu đề Studio |
| **Màn hình xuất** | Hội chúng | Nút chiếu trên cửa sổ Điều khiển, hoặc **Phát** trong Cài đặt → Màn hình xuất |
| **Điện thoại** | Mục sư, ban hát, người xem | Quét mã QR trong bảng **Điều khiển từ xa** |

Nút đóng (✕) của cửa sổ Điều khiển đóng hẳn cửa sổ đó; mở lại bằng nút **Điều khiển** trong Studio. Màn hình xuất không có thanh tiêu đề để hội chúng chỉ thấy nội dung.

## Thuật ngữ

**Slide.** Một trang hiện lên màn chiếu, gồm nền và các **lớp** (chữ, ảnh, video, hình). Slide sinh từ nội dung (Kinh Thánh, bài hát, bài giảng, văn bản) nhớ nguồn của nó nên sinh lại được khi bạn sửa nội dung.

**Nhóm.** Một tập slide có tên, ví dụ "Thánh ca mở đầu" hay "Bài giảng". Nhóm dùng để sắp xếp, khoá, lưu làm Mẫu, đóng gói và gắn kịch bản chạy.

**Danh sách phát.** Thứ tự thật mà nút Tiếp/Trước đi qua trên Màn hình chính. Thường trùng với thứ tự Nhóm, nhưng slide ẩn hoặc slide khoá cho màn khác sẽ không nằm trong đó. Xem bằng **Xem Danh sách phẳng (thứ tự thật)** ở cây slide.

**Màn hình xuất.** Một đầu ra hình ảnh. Có đúng một **Màn hình chính** (cố định, không đổi được); các màn khác là màn phụ.

**Luồng màn hình.** Kịch bản cho màn phụ: khi Màn hình chính ở slide X thì màn phụ sao chiếu, giữ nguyên, ẩn hình hay hiện một slide khác.

**Lớp phủ.** Nội dung nằm đè lên slide và không đổi khi chuyển slide: logo, chữ chạy, đồng hồ, khung tên diễn giả, nền phủ.

**Bố cục và Chủ đề.** Bố cục quyết định vị trí và cỡ chữ của từng ô; chủ đề quyết định màu, phông và nền. Hai thứ kết hợp thành **Thiết kế** cho từng loại nội dung.

**Phiên Thờ Phượng.** Một file `.kproj` chứa trọn một buổi nhóm: slide, Nhóm, Màn hình xuất, Luồng màn hình, Lớp phủ, vai trò điện thoại. Xuất ra `.kon` để gửi đi.

**Bản đang chiếu.** Khi đang trình chiếu, màn hình đọc một bản chụp của slide. Studio lúc đó là bản nháp; thay đổi chỉ lên màn khi bạn bấm **Đồng bộ**.

## Dữ liệu nằm ở đâu

| Dữ liệu | Nơi lưu | Khi đóng hay xoá Phiên |
|---|---|---|
| Kinh Thánh, ghi chú, tô màu, chủ đề, Sổ tay | Thư mục dữ liệu ứng dụng | Không ảnh hưởng |
| Thư viện Mẫu, Bộ sưu tập, Khuôn, bố cục, chủ đề, thiết kế | Thư mục dữ liệu ứng dụng | Không ảnh hưởng |
| Slide, Nhóm, Màn hình xuất, Luồng, Lớp phủ, vai trò, phân đoạn | File `.kproj` của Phiên | Mất khi xoá Phiên |
| Cài đặt theo máy (chất lượng nền động, bù trễ nhạc, giao diện) | Máy đang dùng | Không đi theo file Phiên |

Khi chưa mở Phiên nào, Studio chạy ở **Danh sách cục bộ**, một vùng nháp không xuất file được và không có Lớp phủ. Hãy luôn làm việc trong một Phiên. Huy hiệu tên Phiên trên thanh tiêu đề Studio cho biết bạn đang ở đâu.

## Dòng công việc điển hình

```
Reader ── chọn câu, ghi chú ──► Sổ tay bài học
                                     │ Tạo slide
                                     ▼
Phiên Thờ Phượng ◄── Thêm nội dung ── Studio ── Thiết kế
                                     │
                     Điều khiển ─────┼───── Điện thoại
                                     ▼
                              Màn hình xuất
```
