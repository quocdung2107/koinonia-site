---
title: Xử lý sự cố
description: Cách xử lý khi Koinonia không mở được, slide không đổi, điện thoại không nối hoặc video không có tiếng.
---

# Xử lý sự cố

Đang giữa buổi nhóm thì mở [bảng xử lý nhanh](/guide/service-checklist#xu-ly-su-co-giua-buoi). Trang này để tìm nguyên nhân khi có thì giờ.

## Cài đặt và khởi động

**Windows báo "Windows đã bảo vệ máy tính của bạn".** Tệp MSI chưa có chữ ký số nên Windows hỏi lại. Chọn **Thông tin thêm → Vẫn chạy**, hoặc cài từ Microsoft Store.

**macOS không cho mở.** Vào **Cài đặt hệ thống → Quyền riêng tư & Bảo mật**, bấm **Vẫn mở**.

**Linux: bấm vào tệp AppImage không có gì xảy ra.** Tệp cần được phép chạy. Mở thuộc tính của tệp và bật quyền đó. Một số bản Linux phải cài thêm gói FUSE.

**Đóng rồi mà ứng dụng vẫn chạy.** Phải đóng cửa sổ chính bằng nút ✕ thì mọi thứ mới tắt hết. Nếu vẫn còn, tắt Koinonia trong Task Manager (Windows) hoặc Activity Monitor (macOS).

**Hướng dẫn nói có một nút mà tìm không thấy.** Chuyển sang chế độ **Đầy đủ** ở **Cài đặt → Chung**.

## Soạn slide

**Mở lên không thấy slide đã làm.** Xem tên Phiên ở thanh trên cùng, có thể bạn đang mở Phiên khác. Lỡ xoá mất thì lấy lại từ [Bản sao lưu](/guide/projects#ban-sao-luu).

**Chữ bị tràn hoặc bị cắt.** Bấm **Kiểm tra toàn bộ** để tìm hết slide bị tràn. Với từng slide, dùng **Tách slide thành 2** hoặc bật **Tự thu nhỏ chữ cho vừa khung**.

**Đổi chủ đề rồi mà slide cũ vẫn như trước.** Slide đã tạo không tự đổi theo. Bấm **Áp…** ở tab Slide để đổi. [Vì sao lại vậy?](/guide/design#nguyen-tac-slide-giu-ban-chup)

**Kéo slide không được, hiện hộp "Bị chặn bởi Khóa Nhóm".** Ai đó đã khoá Nhóm này. Chắc chắn muốn đổi thì bấm **Bỏ khoá và tiếp tục**.

**Nhập PowerPoint bị thiếu.** Video, âm thanh, SmartArt và biểu đồ chưa nhập được. Chụp biểu đồ thành ảnh rồi thêm vào slide là cách nhanh nhất.

**Gõ `[...]` trong Sổ tay mà báo không tìm thấy câu.** Xem lại mã sách ở hộp Chọn sách, số chương và số câu. Mỗi địa chỉ chỉ lấy được câu trong một chương; đoạn qua hai chương thì gõ hai địa chỉ.

## Trình chiếu

**Bấm Tiếp mà màn chiếu không đổi.** Bạn đã bấm **Bắt đầu chiếu** chưa? Nếu rồi, xem thẻ đang chọn ở hàng trên của cửa sổ Điều khiển có đúng là màn đó không.

**Sửa slide mà màn chiếu vẫn như cũ.** Bấm **Đồng bộ**.

**Bấm Tiếp thì nhảy qua mất một slide.** Slide đó đang ẩn, hoặc Nhóm của nó bị khoá cho màn khác.

**Muốn hiện từng dòng mà cả slide hiện một lượt.** Trong **Thứ tự chạy** của slide, các dòng phải đặt kiểu **Bước**.

**Hình lên nhầm màn.** Bấm **Chuẩn bị**, rồi **Nhận diện**, rồi chọn lại màn. Chuyện này hay gặp khi cắm máy chiếu sau khi đã mở Koinonia.

**Màn phụ đứng yên hoặc đen.** Bấm **Theo màn hình Chính** ở thẻ của nó. Vẫn vậy thì xem lại [Luồng màn hình](/guide/outputs#luong-man-hinh).

**Nền động hoặc hoạt cảnh bị giật.** Đổi [chất lượng nền động](/guide/backgrounds#hieu-nang) sang **Tiết kiệm**. Chưa đủ thì mở ⋯ → **Tắt hoạt cảnh** ở cửa sổ Điều khiển.

**Slide luôn chậm hơn nhạc một chút.** Rê chuột lên thanh thời gian ở mục Kịch bản để xem độ lệch, rồi chỉnh **Bù trễ máy này (ms)** trong hộp kịch bản.

**Mở Phiên trên máy khác thì mất ảnh nền động.** Ảnh và tệp Lottie dùng trong nền động không nằm trong `.kon`. Chép chúng sang máy kia rồi chọn lại.

## Điện thoại

**Quét mã mà trang không mở.** Điện thoại phải ở cùng Wi-Fi với máy tính, không phải 4G. Wi-Fi dành cho khách thường chặn các máy thấy nhau, thử mạng khác.

**Trình duyệt báo trang không an toàn.** Trang chạy trên chính máy tính của bạn nên trình duyệt không nhận ra. Chọn tiếp tục.

**Nhập PIN báo sai.** Mã đổi mỗi lần bật server, nhìn lại mã đang hiện trên máy tính. Sai năm lần thì phải đợi 30 giây, sai tiếp thì đợi lâu hơn.

**Nút trên điện thoại bị mờ.** Vai trò của điện thoại đó không có quyền này. Sửa ở **Quản lý vai trò**.

**Có dòng cảnh báo đỏ.** Nhóm dành cho vai trò đó đã bị xoá hoặc không còn slide. Chọn Nhóm khác cho vai trò.

## Lời theo nhạc

**Không tải được phần nghe lời.** Lần đầu cần Internet để tải khoảng 330 MB. Mạng yếu thì tải ở máy khác, chép sang rồi dùng **Lấy từ tệp có sẵn…**.

**Nhiều dòng "Nghe không khớp".** Người hát trong bản thu hát khác với lời bạn dán, hoặc hát lặp thêm một đoạn. Sửa lời cho đúng như đang nghe rồi căn lại.

## Ghi video

**Video không có tiếng.** Xem vạch **Mức tiếng** có chạy khi nói vào micro không. Không chạy thì kiểm tra dây, kênh ra của bàn trộn và ngõ vào đã chọn. Trên Windows, xem thêm ứng dụng có được phép dùng micro không.

**Nghe nhạc hai lần.** Tắt **Ghi kèm tiếng của Koinonia (nhạc, video)**.

**Tiếng tới trước hình.** Tăng **Lùi tiếng bàn trộn**.

## Dùng chung bài hát

**Hai máy không thấy nhau.** Hai máy phải cùng mạng và cùng phiên bản Koinonia. Windows có hỏi về tường lửa thì chọn cho phép ở mạng riêng. Vẫn không thấy thì gõ địa chỉ hiện dưới mã.

**Khác mạng thì không nối được.** Nhiều mạng chặn cách nối này. Gửi bài bằng **Lưu Gói bài hát…**.

## Vẫn chưa được? {#van-chua-giai-quyet-đuoc}

Cập nhật lên bản mới nhất rồi thử lại. Nếu còn lỗi, bấm **Xuất báo cáo lỗi…** ở **Cài đặt → Giới thiệu** và gửi tệp đó qua trang [Hỗ trợ](/support).
