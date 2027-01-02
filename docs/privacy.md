---
title: Chính sách quyền riêng tư
description: Koinonia Bible xử lý dữ liệu của bạn như thế nào.
---

# Chính sách quyền riêng tư

*Áp dụng cho Koinonia Bible trên Windows (gồm bản Microsoft Store), macOS và Linux. Cập nhật ngày 02/01/2027.*

## Tóm tắt

Koinonia Bible là ứng dụng chạy trên máy của bạn. Ứng dụng không gửi số liệu sử dụng, không có quảng cáo và không theo dõi bạn. Mọi thứ bạn tạo ra được lưu trên chính máy tính đó, trừ phần bạn chủ động gửi sang máy khác hoặc chia sẻ lên Internet.

## Dữ liệu lưu trên máy

Ứng dụng lưu các dữ liệu sau trong thư mục dữ liệu của người dùng trên máy:

- Kinh Thánh và các bản dịch bạn tự nạp.
- Ghi chú, câu tô màu, chủ đề và Sổ tay bài học.
- Phiên (file `.kproj`) và bản sao lưu, Bộ sưu tập bài hát, Slide đã lưu, Khuôn, bố cục, chủ đề.
- Ảnh, video, âm thanh bạn đưa vào slide (bản sao hoặc đường dẫn tới file gốc).
- Video màn chiếu bạn đã ghi, trong thư mục bạn chọn.
- Cài đặt giao diện và cài đặt theo máy, nhật ký lỗi.

Các dữ liệu này không được gửi đi đâu nếu bạn không dùng các tính năng chia sẻ nêu dưới đây. Gỡ ứng dụng và xoá thư mục dữ liệu là xoá hết. Khi bạn tự xuất file `.kon` hoặc `.kgroup`, file đó chứa nội dung bạn đã chọn xuất và đi tới nơi bạn gửi.

## Điều khiển bằng điện thoại

Khi bạn bật **Điều khiển từ xa**, ứng dụng mở một máy chủ web trong mạng nội bộ (cổng 8770) để điện thoại cùng mạng Wi-Fi truy cập. Máy chủ chỉ chạy khi bạn bật, đòi mã PIN, và người vận hành phải duyệt từng thiết bị trước khi thiết bị đó được điều khiển. Nội dung slide, ảnh và video đang chiếu được gửi tới điện thoại trong mạng nội bộ đó; ứng dụng không chuyển chúng ra Internet. Tên thiết bị do điện thoại gửi lên chỉ dùng để hiện trong danh sách duyệt trên máy tính.

Hệ điều hành có thể hỏi quyền cho ứng dụng nhận kết nối mạng ở lần bật đầu tiên. Đây là quyền cần cho tính năng này.

Ai có mã PIN xem được nội dung đang chiếu, trang hợp âm và màn Sân khấu, gồm ghi chú của slide và lời nhắn bạn gửi lên đó.

## Camera và micro

Ứng dụng chỉ dùng camera khi bạn thêm **Nguồn trực tiếp**, và chỉ dùng micro hoặc ngõ vào âm thanh khi bạn chọn tiếng cho nguồn đó hoặc chọn **Tiếng từ bàn trộn** để ghi video. Khi bạn dùng điện thoại làm camera, hình đi thẳng từ điện thoại sang máy tính trong mạng Wi-Fi.

Hình và tiếng chỉ được lưu lại khi bạn bấm ghi video, thành tệp trên máy của bạn. Ứng dụng không gửi chúng đi đâu. Nếu video có hình hoặc giọng của người khác, bạn chịu trách nhiệm xin phép họ trước khi chia sẻ.

## Lời theo nhạc

Lần đầu bạn bấm **Căn lời**, ứng dụng tải các mô hình nghe giọng hát (khoảng 330 MB) từ GitHub, hoặc từ Hugging Face khi GitHub không tải được. Hai dịch vụ này thấy địa chỉ Internet của máy bạn như khi tải bất kỳ tệp nào. Bản nhạc và lời được xử lý ngay trên máy, không gửi đi đâu.

## Kết nối (API)

Mục này mặc định tắt. Khi bạn bật, chương trình khác trên máy có khoá kết nối đọc được tên Phiên, danh sách slide và chuyển được slide. Máy khác trong mạng chỉ vào được khi bạn bật thêm **Cho máy khác trong mạng điều khiển**.

## Bài hát dùng chung giữa các máy

Khi bạn ghép hai máy, bài hát và Phiên bạn gửi đi thẳng từ máy này sang máy kia, có mã hoá. Mặc định hai máy chỉ trao đổi trong mạng nội bộ.

Nếu bạn bật **Đồng bộ qua Internet**, hai máy tìm nhau nhờ máy chủ của Koinonia trên Supabase và máy chủ STUN của Cloudflare và Google. Các máy chủ này thấy địa chỉ Internet của máy bạn. Lời hẹn kết nối được mã hoá, còn bài hát và Phiên không đi qua và không được lưu ở máy chủ nào.

## Tài khoản và bài hát chia sẻ

Bạn chỉ cần tài khoản khi hội thánh muốn chia sẻ bài hát lên trang Cộng đồng. Xem và lấy bài đã chia sẻ không cần tài khoản.

Nếu bạn đăng nhập bằng Google, máy chủ của Koinonia trên Supabase nhận email, tên và ảnh đại diện trong tài khoản Google đó. Phiên đăng nhập được mã hoá và lưu trên máy bằng cơ chế bảo mật của hệ điều hành. Email không hiện cho người khác.

Quy định về nội dung được đăng nằm ở [Điều khoản sử dụng](/terms#quy-dinh-noi-dung).

Khi bạn bấm **Công khai** ở một bài, lời, hợp âm, tác giả, nguồn và tên, tỉnh thành của hội thánh được đưa lên Internet để ai cũng xem được. Ghi chú, thẻ và cách trình chiếu không được gửi. Bạn gỡ bài xuống được bất cứ lúc nào, nhưng bản người khác đã lấy về vẫn còn ở máy họ. Muốn xoá tài khoản và mọi bài đã chia sẻ, liên hệ qua trang [Hỗ trợ](/support).

Trang Cộng đồng đếm mỗi bài được mở bao nhiêu lần trong ngày và ghi lại câu bạn tìm, để xếp bài được xem nhiều và biết các hội thánh đang tìm bài nào mà chưa có. Số liệu này không kèm địa chỉ Internet, tài khoản hay mã nhận dạng nào. Máy chủ Supabase vẫn thấy địa chỉ Internet của máy bạn và giữ nhật ký kết nối trong khoảng một ngày, như khi bạn mở trang web bất kỳ. Đừng gõ thông tin riêng vào ô tìm.

Khi bạn báo một bài, lý do và cách liên lạc bạn điền được gửi cho người vận hành.

## Quyền ứng dụng yêu cầu

Bản Microsoft Store khai báo ba quyền:

- **Sử dụng tất cả tài nguyên của hệ thống** (full trust): mở cửa sổ trình chiếu trên nhiều màn hình, đọc file ảnh, video, PowerPoint bạn chọn, và chạy máy chủ điều khiển trong mạng nội bộ. Quyền này không dùng để đọc dữ liệu ngoài những file bạn chủ động mở.
- **Camera**: cho Nguồn trực tiếp.
- **Micro**: cho tiếng của Nguồn trực tiếp và khi ghi video màn chiếu.

Bạn từ chối camera hoặc micro trong cài đặt của Windows thì các phần còn lại vẫn chạy bình thường.

## Báo cáo lỗi

Ứng dụng không tự gửi báo cáo lỗi. Nút **Xuất báo cáo lỗi** ở **Cài đặt → Giới thiệu** lưu nhật ký lỗi và cấu hình máy thành một tệp chữ để bạn xem trước và tự gửi.

## Trẻ em

Ứng dụng không dành riêng cho trẻ em và không chủ ý thu thập thông tin của trẻ em. Người đăng ký hội thánh phải từ 18 tuổi.

## Thay đổi chính sách

Khi chính sách thay đổi, trang này được cập nhật kèm ngày hiệu lực. Nếu một phiên bản sau này có thêm tính năng gửi dữ liệu ra ngoài, tính năng đó sẽ là tuỳ chọn và được mô tả ở đây trước khi phát hành.

## Liên hệ

Câu hỏi về quyền riêng tư: [quocdung.hs@gmail.com](mailto:quocdung.hs@gmail.com).
