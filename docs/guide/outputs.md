---
title: Màn hình xuất & Luồng màn hình
description: Cấu hình nhiều màn chiếu, gán màn vật lý, và kịch bản Luồng màn hình cho các màn phụ.
---

# Màn hình xuất & Luồng màn hình

Mỗi **Màn hình xuất** là một cửa sổ toàn màn hình gán vào một màn vật lý: máy chiếu hội trường, TV sảnh chờ, màn phụ cho ban hát. Có đúng một **Màn hình chính**, là mốc cho danh sách phát, điều hướng và điện thoại. Màn hình chính cố định, không đổi được. Các màn khác là màn phụ.

Nếu Hội Thánh chỉ dùng một máy chiếu, bạn chỉ cần phần đầu trang này.

## Cấu hình

**Cài đặt → Màn hình xuất**:

| Thiết lập | Ý nghĩa |
|---|---|
| **Tên Màn hình xuất** | Đặt theo công dụng: "Màn chính", "Song ngữ", "Ban hát" |
| **Thêm / Xóa Màn hình xuất** | Quản lý danh sách |
| Khung | Tỉ lệ và kích thước khung slide của màn đó, chọn sẵn hoặc tuỳ chỉnh |
| **Dùng màn hình vật lý** | Gán vào máy chiếu, TV cụ thể; **Tự động chọn màn hình** để ứng dụng tự dò; màn có nhãn **(chính)** là màn máy tính |
| **Tắt hoạt cảnh cho Màn hình xuất này** | Cho màn yếu hoặc nội dung cần đơn giản |
| **Phát** / **Mở tất cả Màn hình xuất** | Mở cửa sổ chiếu |

Cắm máy chiếu và để hệ điều hành nhận màn trước khi gán. Cắm sau thì quay lại kiểm tra mục này.

Cấu hình Màn hình xuất lưu trong Phiên, và lưu được thành Mẫu loại *Cấu hình Màn hình xuất* để dùng cho Phiên khác.

## Một máy chiếu

1. Cắm máy chiếu.
2. **Cài đặt → Màn hình xuất**, gán Màn hình chính vào máy chiếu, chọn khung đúng tỉ lệ máy chiếu.
3. Mở cửa sổ Điều khiển, bấm nút chiếu.

## Luồng màn hình

Với nhiều màn, **Cài đặt → Luồng màn hình** trả lời câu hỏi: *khi Màn hình chính ở slide X, màn phụ làm gì?*

| Hành động | Màn phụ |
|---|---|
| Theo mặc định | Dùng quy tắc chung |
| **Sao chiếu** | Hiện y hệt Màn hình chính, cùng slide, cùng bước |
| **Hiện slide…** | Hiện một slide khác do bạn chỉ định |
| **Giữ nguyên** | Giữ nội dung đang có |
| **Ẩn hình** | Màn đen |

Ví dụ: màn song ngữ dùng **Hiện slide…** trỏ tới slide bản dịch tương ứng; màn ban hát dùng **Giữ nguyên** trong lúc giảng để giữ lời bài vừa hát; màn sảnh chờ dùng **Ẩn hình** hoặc một slide thông báo.

Trình sửa chia ba cột: trình tự của Màn hình chính, hành động của màn phụ đang sửa, và kho slide nguồn (tìm theo tiêu đề, nội dung, tham chiếu). Chọn nhiều mục hai bên rồi kéo:

| Bạn chọn | Kết quả |
|---|---|
| 1 nguồn → nhiều đích | Cùng một slide nguồn cho mọi đích |
| N nguồn → N đích | Ghép lần lượt 1-1 |
| N nguồn → M đích, khác số lượng | Ứng dụng hỏi lại, không tự đoán |

Mọi thay đổi hiện bản **xem trước** trước khi áp. **Sao chép từ Màn hình xuất khác** lấy nguyên kịch bản của màn khác; **Về mặc định** xoá thiết lập riêng.

Cây slide trong Studio hiện biểu tượng luồng của từng slide, kể cả cảnh báo khi một luật **Hiện slide** trỏ tới slide đã bị xoá.

Sửa Luồng màn hình trong lúc đang chiếu: các màn phụ tiếp tục chạy kịch bản cũ cho tới khi bạn bấm **Đồng bộ**. Màn hình xuất mới thêm vào thì theo kịch bản mới ngay.

## Phân biệt với Khoá Màn hình xuất

| | Khoá Màn hình xuất | Luồng màn hình |
|---|---|---|
| Trả lời | Slide này thuộc màn nào? | Màn phụ làm gì khi màn chính ở slide X? |
| Danh sách phát của màn chính | Bỏ slide đã khoá ra | Không đổi |
| Đặt ở | Bảng Khoá của Nhóm | Cài đặt → Luồng màn hình |
