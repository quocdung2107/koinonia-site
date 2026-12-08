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

**Ứng dụng mở chậm hoặc vẫn chạy ngầm sau khi đóng.** Thoát bằng nút ✕ của cửa sổ chính để tắt cả Màn hình xuất và tiến trình nền. Nếu vẫn còn, kết thúc tiến trình Koinonia trong Task Manager (Windows) hoặc Activity Monitor (macOS) rồi mở lại.

**Sau khi cập nhật, Reader thiếu bản dịch cũ.** Từ 3.1.0, gói cài chỉ mang VIET1925 và KJV1769. Bản dịch khác nạp lại từ file XML trong **Cài đặt → Kinh Thánh**.

## Soạn slide

**Sửa slide xong mở lại thì mất.** Bạn đang ở Danh sách cục bộ. Kiểm tra huy hiệu tên Phiên trên thanh Studio; dùng **Tệp → Lưu vào Thư viện Mẫu** để cứu nội dung rồi chuyển sang làm trong một Phiên.

**Không sinh được slide, ứng dụng đưa về trang Phiên.** Sinh slide cần một Phiên đang mở.

**Chữ bị cắt hoặc tràn.** Bấm **Kiểm tra toàn bộ** ở cây slide để thấy slide tràn. Xử lý bằng **Tách slide thành 2**, bật **Tự thu nhỏ chữ cho vừa khung**, hoặc sinh lại qua **Xem trước** và tăng số phần.

**Sửa chủ đề mà slide cũ không đổi.** Đúng thiết kế: slide giữ bản chụp chủ đề và bố cục lúc sinh. Dùng **Áp…** hoặc **Sinh lại**. Xem [Bố cục & Chủ đề](/guide/design#nguyen-tac-slide-giu-ban-chup).

**Không kéo được slide, hiện hộp "Bị chặn bởi Khóa Nhóm".** Nhóm đang khoá. Hộp nêu khoá nào; tắt khoá đó nếu bạn thật sự muốn đổi.

**Nhập PowerPoint thiếu video, SmartArt, biểu đồ.** Các phần này chưa nhập được; xem báo cáo của từng slide và thêm lại bằng lớp ảnh, video.

**Bố cục báo "chưa có bản cho" tỉ lệ khung đang dùng.** Bố cục đang được co giãn từ biến thể khác. Xếp lại slide rồi **Lưu làm biến thể cho khung …**.

**Địa chỉ `[...]` trong Sổ tay báo không tìm thấy.** Kiểm tra mã viết tắt của sách (xem trong hộp Chọn sách), số chương, số câu; khoảng câu chỉ trong một chương.

## Trình chiếu

**Bấm Tiếp mà màn chiếu không đổi.** Màn hình xuất chưa mở. Bấm nút chiếu trên cửa sổ Điều khiển.

**Sửa slide mà màn chiếu không cập nhật.** Đang chiếu thì Studio là bản nháp. Bấm **Đồng bộ**.

**Slide bị bỏ qua khi bấm Tiếp.** Slide đang ẩn, hoặc thuộc Nhóm khoá cho Màn hình xuất khác. Mở **Xem Danh sách phẳng (thứ tự thật)** để kiểm.

**Bấm Tiếp mà cả slide hiện một lượt.** Không dòng nào trong **Thứ tự chạy** đặt kiểu **Bước**.

**Màn phụ không theo màn chính, hoặc kẹt ở màn đen.** Màn phụ đang ghi đè thủ công hoặc đang Ẩn hình. Bấm **Theo Màn hình chính** hoặc **Bật lại hình**; nếu vẫn vậy, kiểm tra Luồng màn hình.

**Máy chiếu nhận nhầm màn.** Kiểm tra **Dùng màn hình vật lý** trong Cài đặt → Màn hình xuất, nhất là khi cắm máy chiếu sau lúc cấu hình.

**Hoạt cảnh hoặc nền động giật.** Hạ **Nền động** xuống Tiết kiệm, tắt hoạt cảnh cho Màn hình xuất đó, hoặc tắt hoạt cảnh toàn cục bằng nút trên thanh tiêu đề Studio. Bật bảng đo hiệu năng để xem máy chiếu thật chạy được bao nhiêu khung hình.

**Slide nhạc chạy lệch so với bài hát.** Xem dòng **Lệch** trên dải kịch bản, tăng **Bù trễ máy này** nếu slide luôn trễ đều.

**Ảnh hoặc nền Lottie mất khi mở Phiên trên máy khác.** Ảnh trong nền động và file Lottie được tham chiếu theo đường dẫn trên máy, không đi theo `.kon`. Chép kèm các file đó.

## Điện thoại

**Điện thoại không mở được trang.** Kiểm tra điện thoại đang ở đúng Wi-Fi (không phải 4G), server đang **Đang chạy**, thử gõ tay địa chỉ IP.

**Nhập PIN báo sai.** PIN đổi mỗi lần bật server. Số lần thử sai có giới hạn.

**Nút trên điện thoại bị mờ.** Vai trò không có quyền đó, sửa trong **Quản lý vai trò**.

**Điện thoại hiện dải cảnh báo đỏ.** Nhóm giới hạn của vai trò đã bị xoá hoặc hết slide. Trỏ vai trò sang Nhóm khác.

**Slide trên điện thoại hơi khác màn chiếu.** Trình duyệt điện thoại vẽ chữ khác đôi chút. Màn chiếu là chuẩn.

## Vẫn chưa giải quyết được

Kiểm tra bạn đang dùng bản mới nhất, thoát hẳn và mở lại ứng dụng, rồi liên hệ qua trang [Hỗ trợ](/support).
