import catalog from './bible-packs.json'

/**
 * Dữ liệu cho nhóm trang Sản phẩm (/products/...).
 *
 * THÊM BÀI HÁT MẪU: thêm một mục vào `songs`, đặt ảnh bìa 16:9 vào
 * docs/public/products/. Có `file` thì hiện nút tải, chưa có thì ghi "Sắp có".
 *
 * THÊM VIDEO: điền `youtube` cho bài tương ứng trong `lessons`.
 *
 * GÓI KINH THÁNH: `bible-packs.json` do tools/bible-packs/build.py sinh ra,
 * không sửa tay. Đăng các file .zip xong thì điền `packBaseUrl`.
 */

/* ---------- Bốn bước làm quen ---------- */

export interface Step {
  link: string
  /** Tên ngắn trên thanh bước. */
  short: string
  title: string
  text: string
  cta: string
}

export const steps: Step[] = [
  {
    link: '/download',
    short: 'Cài ứng dụng',
    title: 'Cài Koinonia',
    text: 'Miễn phí cho Windows, macOS và Linux. Mở lên là vào thẳng Studio, có sẵn Kinh Thánh 1925 và King James.',
    cta: 'Tới trang tải'
  },
  {
    link: '/products/bibles',
    short: 'Thêm Kinh Thánh',
    title: 'Thêm Kinh Thánh cho ngôn ngữ của bạn',
    text: 'Số câu giữa các bản được xếp khớp nhau, nên hai hay ba ngôn ngữ lên màn chiếu cùng lúc vẫn đúng câu.',
    cta: 'Chọn bản dịch'
  },
  {
    link: '/products/slides',
    short: 'Chạy bài hát mẫu',
    title: 'Chạy thử một bài hát có kịch bản',
    text: 'Tải một bài mẫu, mở trong Studio và bấm Chạy. Slide tự chuyển đúng đoạn, đúng điệp khúc.',
    cta: 'Xem bài hát mẫu'
  },
  {
    link: '/products/videos',
    short: 'Học vận hành',
    title: 'Tự vận hành một buổi nhóm',
    text: 'Sáu bài ngắn, từ khai báo màn chiếu tới bấm slide bằng điện thoại.',
    cta: 'Xem các bài học'
  }
]

/* ---------- Bài hát mẫu ---------- */

export interface Song {
  id: string
  title: string
  /** Ảnh bìa 16:9 trong docs/public, tốt nhất là ảnh chụp slide bìa của bài. */
  cover: string
  /** Điều người mới học được khi chạy bài này. */
  learn: string
  file?: { url: string; size: string }
}

export const songs: Song[] = [
  {
    id: 'amazing-grace',
    title: 'Amazing Grace',
    cover: '/products/amazing-grace.webp',
    learn: 'Chạy lần lượt từng đoạn. Nên mở bài này trước.'
  },
  {
    id: 'blessed-assurance',
    title: 'Blessed Assurance',
    cover: '/products/blessed-assurance.webp',
    learn: 'Điệp khúc soạn một lần, tự quay lại sau mỗi đoạn.'
  },
  {
    id: 'silent-night',
    title: 'Silent Night',
    cover: '/products/silent-night.webp',
    learn: 'Lời đổi theo file nhạc, không cần người bấm.'
  },
  {
    id: 'song-list',
    title: 'Danh sách bài hát',
    cover: '/products/song-list.webp',
    learn: 'Bấm tên bài để chạy, hết bài tự về lại danh sách.'
  }
]

/* ---------- Bài học ---------- */

export interface Lesson {
  title: string
  text: string
  guide: string
  /** Mã video YouTube: phần sau "watch?v=" trong địa chỉ video. */
  youtube?: string
}

export const lessons: Lesson[] = [
  {
    title: 'Mở Phiên đầu tiên',
    text: 'Cài đặt, tạo Phiên và chọn thiết kế mặc định.',
    guide: '/guide/getting-started'
  },
  {
    title: 'Đưa nội dung lên slide',
    text: 'Sinh slide từ câu Kinh Thánh, lời bài hát hoặc PowerPoint.',
    guide: '/guide/content'
  },
  {
    title: 'Nạp thêm bản dịch',
    text: 'Chọn file, đọc báo cáo kiểm tra rồi nạp.',
    guide: '/guide/bible-data'
  },
  {
    title: 'Chạy bài hát có kịch bản',
    text: 'Sắp bước, đặt vùng lặp và chạy theo nhạc.',
    guide: '/guide/group-playback'
  },
  {
    title: 'Chiếu nhiều màn hình',
    text: 'Màn chính, màn song ngữ và màn ban hát, mỗi nơi một nội dung.',
    guide: '/guide/outputs'
  },
  {
    title: 'Bấm slide bằng điện thoại',
    text: 'Kết nối bằng mã QR, chia vai trò cho từng người.',
    guide: '/guide/remote'
  }
]

/* ---------- Gói Kinh Thánh ---------- */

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
  /** Ma-thi-ơ 11:28 của bản này. */
  sample: string
  note?: string
  /** Không có `download` nghĩa là bản đi kèm sẵn trong ứng dụng. */
  download?: PackFile
  printDownload?: PackFile
}

/**
 * Nơi đặt các file .zip, không có dấu / ở cuối. Để trống thì trang báo các gói
 * chưa mở tải. Vd:
 * https://github.com/quocdung2107/koinonia-site/releases/download/kinh-thanh-2026-12-25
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
    sample: 'Hỡi những kẻ mệt mỏi và gánh nặng, hãy đến cùng ta, ta sẽ cho các ngươi được yên nghỉ.'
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
    sample: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.'
  }
]

const notes: Record<string, string> = {
  POV1895: 'Koinonia 3.1.0 chưa hỗ trợ chữ viết từ phải sang trái trên slide.'
}

export const biblePacks: BiblePack[] = [
  ...bundled,
  ...catalog.packs.map((p) => ({ ...p, note: notes[p.id] }))
]

/** Tên ngôn ngữ viết bằng chính ngôn ngữ đó, theo thứ tự hiện trên trang. */
export const languages = [
  { lang: 'vi', name: 'Tiếng Việt' },
  { lang: 'en', name: 'English' },
  { lang: 'es', name: 'Español' },
  { lang: 'ko', name: '한국어' },
  { lang: 'zh', name: '中文' },
  { lang: 'uk', name: 'Українська' },
  { lang: 'ru', name: 'Русский' },
  { lang: 'pl', name: 'Polski' },
  { lang: 'de', name: 'Deutsch' },
  { lang: 'fa', name: 'فارسی' }
]
