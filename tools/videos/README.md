# Video hướng dẫn

| Thứ | Nằm ở |
|---|---|
| File `.mp4` và phụ đề `.srt` | GitHub Releases của repo này, thẻ ghi ở `release` trong `videos.json` |
| Danh sách bài, dung lượng, mã SHA-256 | `docs/.vitepress/data/videos.json` |
| Ảnh bìa `.webp`, phụ đề `.vtt` cho trình phát | `docs/public/videos/` |
| Tên và mô tả từng bài | `lessons.items` trong `docs/.vitepress/i18n/<ngôn ngữ>.ts` |

Lúc đăng site, GitHub Actions chạy `npm run videos` để chép video từ Releases vào site. Người xem phát video từ GitHub Pages, vì file ở Releases được gửi dưới dạng tải xuống, có trình duyệt không phát. Muốn xem thử trên máy thì chạy `npm run videos` rồi `npm run dev`.

## Thay hoặc thêm video

1. Tạo một bản phát hành **mới** trên trang Releases, ví dụ `video-huong-dan-3.4.0`, tải đủ các file lên. **Bỏ chọn "Set as the latest release"**, vì nút tải ứng dụng trỏ vào bản mới nhất.
2. Sửa `videos.json`: `release`, `appVersion`, tên file, `bytes`, `seconds`, `sha256`.
3. Đặt ảnh bìa và `.vtt` cùng tên với file video vào `docs/public/videos/`.
4. Gộp vào `main`.

Thêm ngôn ngữ thì thêm một khoá vào `files` của từng bài, ví dụ `"es": { ... }`. Bài nào chưa có thì trang dùng bản của ngôn ngữ dự phòng.

Giới hạn của GitHub: mỗi file ở Releases dưới 2 GiB, cả site trên Pages không quá 1 GB và khoảng 100 GB lượt tải mỗi tháng.
