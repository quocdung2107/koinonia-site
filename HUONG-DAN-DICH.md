# Hướng dẫn dịch koinonia-site

Tiếng Việt là bản gốc, nằm thẳng trong `docs/` và giữ nguyên mọi địa chỉ cũ. Mỗi ngôn ngữ khác là một thư mục con có cùng cấu trúc, ví dụ `docs/en/`, và lên mạng ở `/en/...`.

| Thứ cần dịch | Nằm ở |
|---|---|
| Nội dung từng trang | `docs/<ngôn ngữ>/**/*.md` |
| Menu, thanh bên, trang chủ, nút, trang Sản phẩm, trang Cộng đồng | `docs/.vitepress/i18n/<ngôn ngữ>.ts` |
| Danh sách ngôn ngữ | `docs/.vitepress/i18n/index.ts` |
| Câu Kinh Thánh và lời chào trên các màn hình ở trang chủ | `docs/.vitepress/data/home.ts` |
| Video hướng dẫn của từng ngôn ngữ | `docs/.vitepress/data/videos.json`, xem `tools/videos/README.md` |

## Thêm một ngôn ngữ mới

Ví dụ tiếng Tây Ban Nha (`es`):

1. Chép `docs/.vitepress/i18n/en.ts` thành `es.ts`, đổi tên biến thành `es` và dịch phần chữ.
2. Khai báo trong `docs/.vitepress/i18n/index.ts`:

   ```ts
   import { es } from './es'

   es: { label: 'Español', lang: 'es', fallback: 'en', messages: es }
   ```

   `fallback: 'en'` nghĩa là chỗ nào chưa dịch thì hiện tiếng Anh. Bỏ trống thì hiện tiếng Việt. Ngôn ngữ viết từ phải sang trái thêm `dir: 'rtl'`.
3. Chép `docs/en/index.md` sang `docs/es/index.md` rồi dịch. Nên làm tiếp `download.md`, nhóm `products/` và `guide/getting-started.md`. Các trang khác dịch dần, không cần đủ mới đăng.
4. Đánh dấu trang đã dịch xong: `npm run i18n:stamp -- es/index.md es/download.md`
5. Chạy `npm run dev` để xem, `npm run build` để kiểm tra trước khi đăng.

Menu, thanh bên, nút đổi ngôn ngữ và thẻ cho Google tự có, không phải khai báo thêm.

## Quy tắc khi dịch một trang

- **Link viết y như bản gốc**, không thêm tiền tố ngôn ngữ: `[Studio](/guide/studio)`. Lúc dựng, link tự trỏ sang bản cùng ngôn ngữ, hoặc sang bản dự phòng nếu trang đó chưa dịch.
- **Link tới một mục trong trang** (`/guide/content#nhap-hang-loat`): tiêu đề đích trong bản dịch phải mang đúng tên mục đó, ví dụ `## Bulk import {#nhap-hang-loat}`.
- **Tên nút và menu** lấy từ giao diện thật của app: `renderer/locales/<ngôn ngữ>/` trong repo koinonia-bible-app, đúng với phiên bản mà site đang hướng dẫn.
- **Câu Kinh Thánh không tự dịch.** Trích từ một bản dịch đã xuất bản. Câu mẫu trên trang Kinh Thánh giữ nguyên ngôn ngữ của từng bản.
- Trang Quyền riêng tư và Điều khoản là văn bản pháp lý, cần chủ dự án đọc lại trước khi đăng.

Từ dùng trong bản tiếng Anh, theo app 3.4.0:

| Tiếng Việt | Tiếng Anh |
|---|---|
| Kinh Thánh · Soạn · Thiết kế · Thư viện Phiên (bốn tab) | Bible · Studio · Design · Session library |
| Phiên | Session |
| Khuôn Phiên · Slide đã lưu | Session Template · Saved slides |
| Bộ sưu tập · Bài hát chia sẻ | Collection · Shared songs |
| Màn hình chiếu · Màn hình chính | Output · Main output |
| Luồng màn hình | Screen Flow |
| Cửa sổ Điều khiển · Trình chiếu (nút) | Show control · Present |
| Bộ thiết kế | Design set |
| Kịch bản chạy · Lời theo nhạc | Run script · Timed lyrics |
| Ghi trực tiếp | Live notes |
| Ẩn hình | Blank |
| Sổ tay bài học | Study notebook |
| Cơ bản · Đầy đủ | Basic · Full |

Ảnh chụp app nằm ở `docs/public/images/<phiên bản>/<ngôn ngữ>/`, cùng tên file giữa các ngôn ngữ.

## Trang chưa dịch thì sao

- Menu và thanh bên vẫn có trang đó, kèm mã ngôn ngữ sẽ mở ra, ví dụ `Search (VI)`.
- Link trong bài trỏ thẳng về bản dự phòng.
- Bấm nút đổi ngôn ngữ ở một trang chưa dịch thì hiện lời báo "chưa có bản dịch" và nút đọc bản đang có.
- Câu chưa dịch trong file `.ts` lấy theo ngôn ngữ dự phòng.

## Biết bản dịch nào đã cũ

Mỗi trang dịch có dòng `sourceHash` ở đầu file, ghi lại bản gốc lúc dịch. Sửa bản tiếng Việt là mã đổi, nên lần dựng sau sẽ báo:

```
[en] 36/36 trang đã dịch
  1 bản gốc đã đổi sau khi dịch, cần xem lại:
    - faq.md
```

Xem nhanh không cần dựng: `npm run i18n`. Trên GitHub Actions, báo cáo này hiện thành cảnh báo màu vàng và không chặn việc đăng.

Cách cập nhật: xem bản gốc đổi gì bằng `git log -p docs/faq.md`, sửa bản dịch cho khớp, rồi chạy `npm run i18n:stamp -- en/faq.md`. Nếu chỉ sửa lỗi chính tả tiếng Việt, không ảnh hưởng bản dịch, thì chạy luôn lệnh đó.
