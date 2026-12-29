import catalog from './bible-packs.json'

/**
 * Dữ liệu trang Sản phẩm (/products).
 *
 * THÊM MỘT MÓN: thêm một mục vào `scripts` hoặc `videos` bên dưới, không cần
 * sửa giao diện. Thẻ tự ghi "Sắp có" cho tới khi mục đó có `file` hoặc
 * `youtube`, nên chỉ điền hai trường này khi file hay video đã mở được.
 *
 * GÓI KINH THÁNH: `bible-packs.json` do tools/bible-packs/build.py sinh ra,
 * không sửa tay. Đăng các file .zip xong thì điền `packBaseUrl`.
 */

export interface ProductItem {
  id: string
  title: string
  text: string
  /** Bài hướng dẫn chữ liên quan, luôn có. */
  guide: { text: string; link: string }
  /** Gói tải về (.kgroup). */
  file?: { url: string; size: string }
  /** Mã video YouTube, vd "dQw4w9WgXcQ" trong youtube.com/watch?v=dQw4w9WgXcQ. */
  youtube?: string
}

export const scripts: ProductItem[] = [
  {
    id: 'bai-hat-diep-khuc',
    title: 'Bài hát có điệp khúc lặp',
    text: 'Mỗi đoạn một slide, điệp khúc tự quay lại đúng chỗ, lặp tới khi người vận hành bấm Thoát vòng.',
    guide: { text: 'Cách tạo vùng lặp', link: '/guide/group-playback#tao-kich-ban' }
  },
  {
    id: 'slide-theo-nhac',
    title: 'Slide đổi theo bản nhạc',
    text: 'File nhạc làm đồng hồ, mỗi slide gắn một mốc trong bài nên lời hiện đúng lúc.',
    guide: { text: 'Cách đánh mốc nhạc', link: '/guide/group-playback#nhac-lam-đong-ho' }
  },
  {
    id: 'thong-bao-truoc-gio-nhom',
    title: 'Thông báo chạy vòng',
    text: 'Chuỗi thông báo tự chuyển trang và chạy lại từ đầu trong lúc chờ giờ nhóm.',
    guide: { text: 'Cách đặt thời gian giữ', link: '/guide/group-playback#tao-kich-ban' }
  },
  {
    id: 'danh-sach-bai-hat',
    title: 'Danh sách bài hát bấm để chạy',
    text: 'Một slide liệt kê các bài. Bấm tên bài thì bài đó chạy, hết bài tự về lại danh sách.',
    guide: { text: 'Cách gắn liên kết', link: '/guide/group-playback#lien-ket-tren-slide' }
  }
]

export const videos: ProductItem[] = [
  {
    id: 'cai-dat',
    title: 'Cài đặt và bắt đầu',
    text: 'Từ lúc tải về tới khi câu Kinh Thánh đầu tiên lên màn chiếu.',
    guide: { text: 'Đọc bài hướng dẫn', link: '/guide/getting-started' }
  },
  {
    id: 'nap-ban-dich',
    title: 'Nạp một bản dịch Kinh Thánh',
    text: 'Chọn file, xem báo cáo kiểm tra rồi nạp.',
    guide: { text: 'Đọc bài hướng dẫn', link: '/guide/bible-data' }
  },
  {
    id: 'kich-ban',
    title: 'Tạo kịch bản cho một Nhóm slide',
    text: 'Sắp bước, tạo vùng lặp và chạy theo nhạc.',
    guide: { text: 'Đọc bài hướng dẫn', link: '/guide/group-playback' }
  },
  {
    id: 'nhieu-man-hinh',
    title: 'Chiếu nhiều màn hình',
    text: 'Đặt nội dung riêng cho màn chính, màn song ngữ và màn ban hát.',
    guide: { text: 'Đọc bài hướng dẫn', link: '/guide/outputs' }
  }
]

export interface PackFile {
  file: string
  bytes: number
  sha256: string
}

export interface BiblePack {
  id: string
  language: string
  lang: string
  name: string
  year: string
  license: string
  copyright: string
  scope: string
  /** Giăng 3:16 của bản này, dùng cho khung xem thử. */
  sample: string
  /** Lưu ý riêng của bản, hiện ngay trên thẻ. */
  note?: string
  /** Không có `download` nghĩa là bản đi kèm sẵn trong ứng dụng. */
  download?: PackFile
  printDownload?: PackFile
}

/**
 * Nơi đặt các file .zip, không có dấu / ở cuối. Để trống thì mọi gói ghi "Sắp có".
 * Vd: https://github.com/quocdung2107/koinonia-site/releases/download/kinh-thanh-2026-12-25
 */
export const packBaseUrl = ''

const bundled: BiblePack[] = [
  {
    id: 'VIET1925',
    language: 'Tiếng Việt',
    lang: 'vi',
    name: 'Kinh Thánh Tiếng Việt',
    year: '1925',
    license: 'Public Domain',
    copyright: 'Public domain',
    scope: 'full',
    sample:
      'Vì Đức Chúa Trời yêu thương thế gian, đến nỗi đã ban Con một của Ngài, hầu cho hễ ai tin Con ấy không bị hư mất mà được sự sống đời đời.'
  },
  {
    id: 'KJV1769',
    language: 'Tiếng Anh',
    lang: 'en',
    name: 'King James Version',
    year: '1769',
    license: 'Public Domain',
    copyright: 'Public domain',
    scope: 'full',
    sample:
      'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.'
  }
]

const notes: Record<string, string> = {
  POV1895: 'Koinonia 3.1.0 chưa hỗ trợ chữ viết từ phải sang trái trên slide.'
}

// Các bản cùng ngôn ngữ đứng cạnh nhau, bản đi kèm đứng trước.
const all: BiblePack[] = [...bundled, ...catalog.packs.map((p) => ({ ...p, note: notes[p.id] }))]
const languages = [...new Set(all.map((p) => p.language))]
export const biblePacks = languages.flatMap((l) => all.filter((p) => p.language === l))
