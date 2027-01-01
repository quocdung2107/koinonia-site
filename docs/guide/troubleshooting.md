---
title: Xử lý sự cố
description: Triệu chứng thường gặp và cách khắc phục khi cài đặt, soạn slide, trình chiếu và điều khiển bằng điện thoại.
---

# Xử lý sự cố

Đang giữa buổi nhóm thì xem bảng ở cuối [Checklist buổi nhóm](/guide/service-checklist#xu-ly-su-co-giua-buoi). Trang này dành cho việc tìm nguyên nhân.

## Cài đặt và khởi động

**Windows báo "Windows đã bảo vệ máy tính của bạn" khi chạy file MSI.** File chưa ký số. Chọn **Thông tin thêm → Vẫn chạy**, hoặc cài từ Microsoft Store.

**macOS báo không mở được vì không xác minh được nhà phát triển.** Vào **Cài đặt hệ thống → Quyền riêng tư & Bảo mật**, bấm **Vẫn mở**.

**AppImage không chạy.** Cấp quyền thực thi cho file. Một số bản phân phối cần cài thêm gói FUSE.

**Ứng dụng vẫn chạy ngầm sau khi đóng.** Thoát bằng nút ✕ của cửa sổ chính để tắt cả màn hình chiếu và tiến trình nền. Nếu vẫn còn, kết thúc tiến trình Koinonia trong Task Manager (Windows) hoặc Activity Monitor (macOS) rồi mở lại.

**Một phần trong hướng dẫn không thấy trong ứng dụng.** Bạn đang ở chế độ Cơ bản. Chuyển sang **Đầy đủ** ở **Cài đặt → Chung**.

## Soạn slide

**Mở ứng dụng không thấy slide đã làm.** Xem tên Phiên trên thanh tiêu đề, có thể bạn đang mở Phiên khác. Bấm vào tên để chọn lại. Lỡ xoá nội dung thì dùng [Bản sao lưu](/guide/projects#ban-sao-luu).

**Chữ bị cắt hoặc tràn.** Bấm **Kiểm tra toàn bộ** ở cây slide để thấy slide tràn. Xử lý bằng **Tách slide thành 2**, bật **Tự thu nhỏ chữ cho vừa khung**, hoặc sinh lại qua **Xem trước** và tăng số phần.

**Sửa chủ đề mà slide cũ không đổi.** Đúng thiết kế: slide giữ bản chụp chủ đề và bố cục lúc sinh. Dùng **Áp…** hoặc **Sinh lại**. Xem [Bố cục & Chủ đề](/guide/design#nguyen-tac-slide-giu-ban-chup).

**Không kéo được slide, hiện hộp "Bị chặn bởi Khoá Nhóm".** Nhóm đang khoá. Hộp nêu khoá nào; bấm **Bỏ khoá và tiếp tục** nếu bạn thật sự muốn đổi.

**Nhập PowerPoint thiếu video, SmartArt, biểu đồ.** Các phần này chưa nhập được; xem báo cáo của từng slide và thêm lại bằng lớp ảnh, video.

**Bố cục báo "chưa có bản cho" tỉ lệ khung đang dùng.** Bố cục đang được co giãn từ biến thể khác. Xếp lại slide rồi **Lưu làm biến thể cho khung …**.

**Địa chỉ `[...]` trong Sổ tay báo không tìm thấy.** Kiểm tra mã viết tắt của sách (xem trong hộp Chọn sách), số chương, số câu; khoảng câu chỉ trong một chương.

## Trình chiếu

**Bấm Tiếp mà màn chiếu không đổi.** Màn hình chiếu chưa mở. Bấm **Bắt đầu chiếu** trên cửa sổ Điều khiển. Nếu đang **Tự điều khiển**, màn đó chỉ nhận lệnh ở thẻ của nó.

**Sửa slide mà màn chiếu không cập nhật.** Đang chiếu thì tab Soạn là bản nháp. Bấm **Đồng bộ**.

**Slide bị bỏ qua khi bấm Tiếp.** Slide đang ẩn, hoặc thuộc Nhóm khoá cho Màn hình chiếu khác. Mở **Xem Danh sách phẳng (thứ tự thật)** để kiểm.

**Bấm Tiếp mà cả slide hiện một lượt.** Không dòng nào trong **Thứ tự chạy** đặt kiểu **Bước**.

**Màn phụ không theo màn chính, hoặc kẹt ở màn đen.** Màn phụ đang ghi đè thủ công hoặc đang Ẩn hình. Bấm **Theo màn hình Chính** hoặc **Hiện lại**; nếu vẫn vậy, kiểm tra Luồng màn hình.

**Máy chiếu nhận nhầm màn.** Kiểm tra **Dùng màn hình vật lý** trong Cài đặt Phiên → Màn hình chiếu, nhất là khi cắm máy chiếu sau lúc cấu hình. Nút **Nhận diện** hiện số lên từng màn.

**Hoạt cảnh hoặc nền động giật.** Hạ **Nền động** xuống Tiết kiệm, tắt hoạt cảnh cho Màn hình chiếu đó, hoặc chọn ⋯ **→ Tắt hoạt cảnh** trong cửa sổ Điều khiển. Bật bảng đo hiệu năng để xem máy chiếu thật chạy được bao nhiêu khung hình.

**Slide nhạc chạy lệch so với bài hát.** Xem dòng **Lệch** ở mục Kịch bản, tăng **Bù trễ máy này** nếu slide luôn trễ đều.

**Ảnh hoặc nền Lottie mất khi mở Phiên trên máy khác.** Ảnh trong nền động và file Lottie được tham chiếu theo đường dẫn trên máy, không đi theo `.kon`. Chép kèm các file đó.

## Điện thoại

**Điện thoại không mở được trang.** Kiểm tra điện thoại đang ở đúng Wi-Fi (không phải 4G), server đang **Đang chạy**, thử gõ tay địa chỉ IP.

**Nhập PIN báo sai.** PIN đổi mỗi lần bật server. Số lần thử sai có giới hạn.

**Trình duyệt cảnh báo khi dùng điện thoại làm camera.** Trang chạy trong mạng nội bộ nên không có chứng chỉ công khai. Chọn tiếp tục, rồi cho phép dùng camera.

**Nút trên điện thoại bị mờ.** Vai trò không có quyền đó, sửa trong **Quản lý vai trò**.

**Điện thoại hiện dải cảnh báo đỏ.** Nhóm giới hạn của vai trò đã bị xoá hoặc hết slide. Trỏ vai trò sang Nhóm khác.

**Slide trên điện thoại hơi khác màn chiếu.** Trình duyệt điện thoại vẽ chữ khác đôi chút. Màn chiếu là chuẩn.

## Lời theo nhạc

**Bấm Căn lời mà không tải được.** Lần đầu cần Internet để tải khoảng 330 MB. Tải sẵn ở máy khác thì dùng **Lấy từ tệp có sẵn…**.

**Nhiều dòng ghi "Nghe không khớp".** Lời khác bản thu. Sửa chữ cho đúng lời hát, thêm những lần hát lại còn thiếu, rồi căn lại.

## Ghi video

**Video không có tiếng bàn trộn.** Kiểm tra dây và kênh ra của bàn trộn, chọn đúng ngõ vào ở **Tiếng từ bàn trộn**, xem vạch **Mức tiếng** có chạy không. Trên Windows, kiểm tra ứng dụng được phép dùng micro.

**Tiếng đi trước hình.** Tăng **Lùi tiếng bàn trộn**.

## Dùng chung bài hát

**Không thấy máy kia.** Hai máy phải cùng mạng, cùng phiên bản Koinonia, và tường lửa cho phép ở mạng riêng. Gõ tay địa chỉ hiện dưới mã nếu không tự tìm thấy.

**Không nối được qua Internet.** Mạng của một trong hai bên chặn nối thẳng. Dùng **Lưu Gói bài hát…** để chuyển tệp.

## Vẫn chưa giải quyết được

Kiểm tra bạn đang dùng bản mới nhất, thoát hẳn và mở lại ứng dụng. Nếu vẫn lỗi, bấm **Xuất báo cáo lỗi…** ở **Cài đặt → Giới thiệu** rồi liên hệ qua trang [Hỗ trợ](/support).
