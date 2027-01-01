---
title: Chính sách quyền riêng tư
description: Koinonia Bible xử lý dữ liệu của bạn như thế nào.
---

# Chính sách quyền riêng tư

*Áp dụng cho Koinonia Bible trên Windows (gồm bản Microsoft Store), macOS và Linux. Cập nhật ngày 01/01/2027.*

## Tóm tắt

Koinonia Bible là ứng dụng chạy trên máy của bạn. Ứng dụng không gửi số liệu sử dụng, không có quảng cáo và không theo dõi bạn. Mọi thứ bạn tạo ra được lưu trên chính máy tính đó, trừ phần bạn chủ động gửi sang máy khác hoặc chia sẻ lên Internet.

## Dữ liệu lưu trên máy

Ứng dụng lưu các dữ liệu sau trong thư mục dữ liệu của người dùng trên máy:

- Kinh Thánh và các bản dịch bạn tự nạp.
- Ghi chú, câu tô màu, chủ đề và Sổ tay bài học.
- Phiên Thờ Phượng (file `.kproj`), Thư viện Mẫu, bố cục, chủ đề, thiết kế.
- Ảnh, video, âm thanh bạn đưa vào slide (bản sao hoặc đường dẫn tới file gốc).
- Cài đặt giao diện và cài đặt theo máy.

Các dữ liệu này không được gửi đi đâu nếu bạn không dùng các tính năng chia sẻ nêu dưới đây. Gỡ ứng dụng và xoá thư mục dữ liệu là xoá hết. Khi bạn tự xuất file `.kon` hoặc `.kgroup`, file đó chứa nội dung bạn đã chọn xuất và đi tới nơi bạn gửi.

## Điều khiển bằng điện thoại

Khi bạn bật **Điều khiển từ xa**, ứng dụng mở một máy chủ web trong mạng nội bộ (cổng 8770) để điện thoại cùng mạng Wi-Fi truy cập. Máy chủ chỉ chạy khi bạn bật, đòi mã PIN, và người vận hành phải duyệt từng thiết bị trước khi thiết bị đó được điều khiển. Nội dung slide, ảnh và video đang chiếu được gửi tới điện thoại trong mạng nội bộ đó; ứng dụng không chuyển chúng ra Internet. Tên thiết bị do điện thoại gửi lên chỉ dùng để hiện trong danh sách duyệt trên máy tính.

Hệ điều hành có thể hỏi quyền cho ứng dụng nhận kết nối mạng ở lần bật đầu tiên. Đây là quyền cần cho tính năng này.

## Bài hát dùng chung giữa các máy

Khi bạn ghép hai máy, bài hát và Phiên bạn gửi đi thẳng từ máy này sang máy kia, có mã hoá. Mặc định hai máy chỉ trao đổi trong mạng nội bộ.

Nếu bạn bật **Đồng bộ qua Internet**, hai máy tìm nhau nhờ máy chủ của Koinonia trên Supabase và máy chủ STUN của Cloudflare và Google. Các máy chủ này thấy địa chỉ Internet của máy bạn. Lời hẹn kết nối được mã hoá, còn bài hát và Phiên không đi qua và không được lưu ở máy chủ nào.

## Tài khoản và bài hát chia sẻ

Bạn chỉ cần tài khoản khi hội thánh muốn chia sẻ bài hát lên trang Cộng đồng. Xem và lấy bài đã chia sẻ không cần tài khoản.

Nếu bạn đăng nhập bằng Google, máy chủ của Koinonia trên Supabase nhận email, tên và ảnh đại diện trong tài khoản Google đó. Phiên đăng nhập được mã hoá và lưu trên máy bằng cơ chế bảo mật của hệ điều hành. Email không hiện cho người khác.

Khi bạn bấm **Chia sẻ** ở một bài, lời, hợp âm, tác giả, nguồn và tên, tỉnh thành của hội thánh được đưa lên Internet để ai cũng xem được. Ghi chú, thẻ và cách trình chiếu không được gửi. Bạn gỡ bài xuống được bất cứ lúc nào, nhưng bản người khác đã lấy về vẫn còn ở máy họ. Muốn xoá tài khoản và mọi bài đã chia sẻ, liên hệ qua trang [Hỗ trợ](/support).

Khi bạn báo một bài, lý do và cách liên lạc bạn điền được gửi cho người vận hành.

## Quyền ứng dụng yêu cầu

Bản Microsoft Store khai báo quyền "Sử dụng tất cả tài nguyên của hệ thống" (full trust) vì ứng dụng cần mở nhiều cửa sổ trình chiếu trên nhiều màn hình, đọc file ảnh, video, PowerPoint bạn chọn, và chạy máy chủ điều khiển trong mạng nội bộ. Quyền này không dùng để đọc dữ liệu ngoài những file bạn chủ động mở.

## Trẻ em

Ứng dụng không dành riêng cho trẻ em và không chủ ý thu thập thông tin của trẻ em. Người đăng ký hội thánh phải là người lớn.

## Thay đổi chính sách

Khi chính sách thay đổi, trang này được cập nhật kèm ngày hiệu lực. Nếu một phiên bản sau này có tính năng gửi dữ liệu ra ngoài (ví dụ đồng bộ đám mây), tính năng đó sẽ là tuỳ chọn và được mô tả ở đây trước khi phát hành.

## Liên hệ

Câu hỏi về quyền riêng tư: [quocdung.hs@gmail.com](mailto:quocdung.hs@gmail.com).
