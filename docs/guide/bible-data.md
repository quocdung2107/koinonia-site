---
title: Bản dịch Kinh Thánh
description: Hai bản dịch có sẵn, cách thêm bản dịch khác và cách dùng số câu như sách in.
---

# Bản dịch Kinh Thánh

Koinonia có sẵn hai bản, dùng được ngay khi chưa có Internet: **Kinh Thánh Tiếng Việt 1925** (mã VIET1925) và **King James Version 1769** (mã KJV1769).

Thêm, kiểm tra hoặc xoá bản dịch ở ⚙ **Cài đặt → Kinh Thánh**.

## Thêm một bản dịch {#nap-ban-dich}

Bạn cần tệp XML của bản dịch đó và quyền sử dụng nó trong hội thánh.

1. Bấm **Nạp bản dịch…**, chọn tệp, điền mã, tên và ngôn ngữ.
2. Xem báo cáo. Koinonia so tệp với bản chuẩn cùng ngôn ngữ và chỉ ra câu thiếu, câu trùng, câu nằm nhầm địa chỉ. Tệp lấy từ trên mạng khá hay bị lỗi cuối cùng này, nên đọc kỹ trước khi đồng ý nạp.
3. Nạp xong, mở lại tab Kinh Thánh. Chưa thấy bản mới thì tắt Koinonia rồi mở lại.

Với tiếng Việt và tiếng Anh, ứng dụng có bản chuẩn để so. Ngôn ngữ khác thì nó chỉ xem tệp có đủ sách, chương, câu hay không, trừ khi bạn chỉ cho nó một bản đã cài để so cùng.

Nạp lại với cùng một mã là thay bản cũ.

Gói làm sẵn cho các tiếng khác được liệt kê ở trang [Kinh Thánh theo ngôn ngữ](/products/bibles).

::: details Tệp XML cần có dạng nào?
`<bible><testament><book number><chapter number><verse number>`, mỗi tệp một bản dịch. Tên sách lấy từ bản đã cài cùng ngôn ngữ, hoặc từ một tệp JSON riêng.
:::

## Số câu như sách in

Bản 1925 in giấy đánh số câu khác với bản King James ở vài chương. Trong Koinonia, bản 1925 mặc định theo số của King James để so được với bản tiếng Anh.

Hội thánh đọc theo sách in thì vào **Số câu của bản 1925 → Chuyển sang bản giấy** và chọn tệp bản giấy. Tệp này không đi kèm ứng dụng. Ghi chú, màu tô và câu trong Sổ tay tự dời theo số mới, còn địa chỉ bạn tự gõ tay thì phải sửa lấy.

Khi đang dùng bản giấy, bạn không đọc song song bản 1925 với bản khác được, và cũng không đặt nó làm bản dịch riêng cho một màn chiếu. Chuyển về lúc nào cũng được.

## Kiểm tra bản đã cài {#kiem-ban-đa-cai}

Nghi ngờ một bản bị sai câu thì bấm **Kiểm bản đã cài**. Ứng dụng làm lại đúng phép so sánh ở trên.

## Xoá bản dịch

Ứng dụng bắt gõ lại mã bản dịch trước khi xoá, vì xoá rồi không lấy lại được. Slide đã làm từ bản đó vẫn giữ nguyên chữ.

## Khi cập nhật Koinonia {#ban-đi-kem}

Bản cập nhật có thể mang theo dữ liệu Kinh Thánh đã sửa lỗi. Lần mở đầu tiên, hai bản có sẵn được thay mới. Ghi chú, màu tô và bản dịch bạn tự thêm được giữ nguyên.
