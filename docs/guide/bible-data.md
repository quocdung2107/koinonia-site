---
title: Bản dịch Kinh Thánh
description: Bản dịch đi kèm, nạp bản dịch từ XML, kiểm tra câu thiếu, trùng, dời chỗ và xoá bản dịch.
---

# Bản dịch Kinh Thánh

Quản lý bản dịch ở ⚙ **Cài đặt → Kinh Thánh**.

## Bản đi kèm

| Mã | Tên | Ngôn ngữ |
|---|---|---|
| VIET1925 | Kinh Thánh Tiếng Việt 1925 | Tiếng Việt |
| KJV1769 | King James Version (1769) | Tiếng Anh |

Hai bản này được đối chiếu lại toàn bộ trước khi đóng gói, mỗi bản 31.102 câu. Khi một bản cập nhật của ứng dụng mang dữ liệu đi kèm mới hơn, lần khởi động đầu tiên sẽ thay bản cũ trên máy. Bản dịch bạn tự nạp, ghi chú và câu tô màu không bị đụng tới.

## Nạp bản dịch

Bấm **Nạp bản dịch…** và đi qua ba bước.

**1. Chọn file.** File XML có cấu trúc `<bible><testament><book number><chapter number><verse number>`, mỗi file một bản dịch. Tên sách lấy từ một bản đã cài cùng ngôn ngữ, hoặc từ file JSON riêng. Điền **Mã bản dịch**, **Tên bản dịch**, ngôn ngữ và mô tả.

**2. Kiểm tra và xác nhận.** Trước khi ghi, Koinonia đối chiếu file với bản chuẩn tích hợp cùng ngôn ngữ (VIE1925 cho tiếng Việt, KJV cho tiếng Anh). Ngôn ngữ khác thì chỉ kiểm cấu trúc, hoặc bạn chọn một bản đã cài để so. Báo cáo chỉ ra:

- câu thiếu và câu trùng,
- chương, sách lệch cấu trúc,
- **câu bị dời chỗ**: văn bản của một câu nằm nhầm ở địa chỉ khác, lỗi thường gặp trong các file XML lưu hành.

Có cảnh báo thì phải tích xác nhận mới nạp được. Tốt nhất là sửa file theo báo cáo rồi nạp lại.

**3. Xong.** Bản dịch có ngay trong tab Kinh Thánh. Cửa sổ Điều khiển đang mở thì đóng rồi mở lại để thấy bản mới.

Nạp lại cùng mã sẽ ghi đè bản cũ.

## Số câu như sách in

Một số bản in tiếng Việt 1925 đánh số câu khác bản King James ở vài chương. Nếu hội thánh đọc theo sách in, vào **Số câu của bản 1925 → Chuyển sang bản giấy** và chọn tệp bản giấy. Tô màu, ghi chú và câu trong Sổ tay tự dời theo; địa chỉ bạn gõ tay thì không đổi. Khi dùng bản giấy, bản 1925 không so sánh song song với bản dịch khác được. Chuyển về lúc nào cũng được.

## Kiểm bản đã cài

**Kiểm bản đã cài** chạy cùng bộ kiểm tra trên một bản đang có trong máy, so với bản chuẩn hoặc một bản khác cùng ngôn ngữ.

## Xoá bản dịch

Xoá cần gõ lại mã bản dịch để xác nhận. Xoá là vĩnh viễn, gồm cả dữ liệu tìm kiếm của bản đó. Slide đã sinh từ bản dịch đó vẫn giữ nguyên chữ.
