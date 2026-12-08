---
title: Lịch sử cập nhật
description: Những thay đổi chính qua từng phiên bản Koinonia Bible.
---

# Lịch sử cập nhật

## 3.1.0 · 07/12/2026

**Kịch bản chạy theo Nhóm.** Mỗi Nhóm slide có thể có kịch bản riêng: thứ tự bước (một slide xuất hiện nhiều lần được, ví dụ điệp khúc), vùng lặp, thời gian giữ từng bước và việc cần làm khi hết. Kịch bản chạy theo đồng hồ bước hoặc lấy một file nhạc làm đồng hồ, nên lời bài hát đổi đúng theo bản nhạc. Xem [Kịch bản chạy theo Nhóm](/guide/group-playback).

**Liên kết trên slide.** Một lớp chữ có thể trỏ tới một Nhóm khác. Bấm vào nó lúc trình chiếu là chạy kịch bản của Nhóm đó, chạy xong quay lại slide danh sách. Phù hợp cho slide chọn bài hát.

**Gói Nhóm `.kgroup`.** Đóng gói một hoặc nhiều Nhóm kèm slide, ảnh, video, kịch bản, nhạc và cấu hình Màn hình xuất để chuyển sang máy khác.

**Kinh Thánh.** Tab **Cài đặt → Kinh Thánh** để nạp bản dịch từ XML, có bước kiểm tra phát hiện câu thiếu, câu trùng và câu bị dời chỗ trước khi nạp. Hai bản đi kèm (VIET1925 và KJV1769) đã được đối chiếu lại toàn bộ; máy đã cài tự cập nhật khi mở bản mới.

**Tìm kiếm không dấu** nay xử lý đúng chữ "đ": gõ `duc chua troi` tìm ra "Đức Chúa Trời".

**Dừng trình chiếu** (nút ⛔ trên cửa sổ Điều khiển) tắt tất cả Màn hình xuất và dừng kịch bản đang chạy.

## 3.0.1 · 01/12/2026

Bản đầu tiên phát hành trên Microsoft Store (gói MSIX). Kinh Thánh chuyển vào thư mục dữ liệu của người dùng để bản cài ở thư mục chỉ đọc (Store, macOS, Linux) vẫn nạp và xoá bản dịch được. Ứng dụng mở thẳng vào Studio.

## 3.0 · tháng 11/2026

Đợt nâng cấp lớn nhất kể từ bản đầu, tập trung vào phần soạn slide.

**Studio thiết kế lại.** Thanh tiêu đề một hàng, nút **Thêm nội dung** mở ngăn kéo chung cho mọi nguồn (Kinh Thánh, nhập hàng loạt, PowerPoint, gói Nhóm). Cột phải chia bốn tab Slide, Lớp, Định dạng, Hoạt cảnh. Chọn nhiều lớp thì sửa chung trong một bảng.

**Canvas.** Thu phóng từ 10% tới 400%, dời khung bằng công cụ Tay hoặc phím Space, vùng ngoài khung để đặt lớp chờ bay vào. Tám tay nắm đổi cỡ, tay nắm xoay, lật lớp, đường gióng khi kéo.

**Thiết kế, Bố cục và Chủ đề.** Trang **Thiết kế** riêng gom bố cục (vị trí và cỡ chữ từng ô) và chủ đề (màu, phông, nền) thành bộ thiết kế cho từng loại nội dung. Áp cho một slide, một nhóm hay mọi slide cùng loại, có tuỳ chọn giữ phần đã chỉnh tay.

**Sinh slide có xem trước.** Bài hát, văn bản dài và câu Kinh Thánh đi qua hộp Xem trước: chỉnh cỡ chữ từng ô, số phần của mỗi đoạn, thấy trước slide nào phải co chữ hay còn tràn.

**Sổ tay bài học** sinh slide theo bố cục và chủ đề của Phiên, có slide mục lục, trích dẫn và địa chỉ Kinh Thánh viết tắt như `[GIA 3:16]`. Sửa Sổ tay rồi **Sinh lại** đúng chỗ, giữ các slide đã chỉnh tay nếu bạn muốn.

**Hoạt cảnh và chuyển cảnh.** Hiệu ứng Vào/Ra theo bước, Nhấn mạnh, Đường đi vẽ bằng chuột, Dao động, Hạt rơi. Sáu kiểu chuyển cảnh. Mỗi Màn hình xuất nhớ bước đang dở của từng slide.

**Nền động.** 16 engine vẽ bằng GPU (bầu trời sao, cực quang, ánh nến, mặt nước, hạt rơi…) cùng hoạt hình Lottie. Mẫu theo mùa lễ dựng sẵn, gói mẫu JSON để chia sẻ.

**Tự động và media.** Đồng hồ dùng chung, cue "sau N giây", tự chuyển slide, video nền, nhạc nền có fade, nút Dừng khẩn cấp.

**Nhập PowerPoint.** Đọc file `.pptx` thành slide sửa được, giữ chữ, ảnh, hình, chuyển cảnh và phần lớn hoạt cảnh, kèm báo cáo mức độ khớp cho từng slide.

**Thư viện hình** 166 hình dựng sẵn, tìm được bằng tiếng Việt không dấu.

**Bản đang chiếu và nút Đồng bộ.** Khi đang trình chiếu, Studio là bản nháp. Sửa thoải mái, bấm **Đồng bộ** khi muốn đưa thay đổi lên màn hình.

**Đa nền tảng.** Bản cài cho Windows, macOS và Linux. Hiệu năng bản đóng gói cải thiện rõ khi soạn slide nhiều lớp.

## 2.1 · tháng 9/2026

Phiên Thờ Phượng (`.kproj`, xuất `.kon`), Thư viện Mẫu và Bộ sưu tập, Khoá Nhóm, nhiều Màn hình xuất với Luồng màn hình, Lớp phủ, điều khiển bằng điện thoại có vai trò, Sổ tay bài học.

## 1.0 · tháng 7/2026

Bản đầu tiên: đọc, tìm kiếm và trình chiếu Kinh Thánh trên Windows.
