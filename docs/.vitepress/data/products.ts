import catalog from './bible-packs.json'
import videoCatalog from './videos.json'
import type { Messages } from '../i18n/vi'

/**
 * Dữ liệu cho nhóm trang Sản phẩm (/products/...), dùng chung cho mọi ngôn ngữ.
 * Chữ hiện trên trang nằm trong ../i18n/vi.ts (và en.ts...), nối bằng `id`.
 *
 * THÊM BÀI HÁT MẪU: thêm một mục vào `songs`, đặt ảnh bìa 16:9 vào
 * docs/public/products/, viết tên và mô tả ở `songs.items` trong ../i18n/vi.ts.
 * Có `file` thì hiện nút tải, chưa có thì ghi "Sắp có".
 *
 * VIDEO: danh sách nằm ở `videos.json`, file .mp4 nằm ở GitHub Releases, ảnh và
 * phụ đề nằm ở docs/public/videos/. Cách thêm: xem tools/videos/README.md.
 *
 * GÓI KINH THÁNH: `bible-packs.json` do tools/bible-packs/build.py sinh ra,
 * không sửa tay. Đăng các file .zip xong thì điền `packBaseUrl`.
 */

/* ---------- Bốn bước làm quen ---------- */

export interface Step {
  id: keyof Messages['products']['steps']
  link: string
}

export const steps: Step[] = [
  { id: 'install', link: '/download' },
  { id: 'bibles', link: '/products/bibles' },
  { id: 'songs', link: '/products/slides' },
  { id: 'videos', link: '/products/videos' }
]

/* ---------- Bài hát mẫu ---------- */

export interface Song {
  id: keyof Messages['songs']['items']
  /** Ảnh bìa 16:9 trong docs/public, tốt nhất là ảnh chụp slide bìa của bài. */
  cover: string
  file?: { url: string; size: string }
}

export const songs: Song[] = [
  { id: 'amazing-grace', cover: '/products/amazing-grace.webp' },
  { id: 'blessed-assurance', cover: '/products/blessed-assurance.webp' },
  { id: 'silent-night', cover: '/products/silent-night.webp' },
  { id: 'song-list', cover: '/products/song-list.webp' }
]

/* ---------- Bài học ---------- */

export interface VideoFile {
  file: string
  bytes: number
  seconds: number
  sha256: string
}

export interface Lesson {
  id: keyof Messages['lessons']['items']
  guide: string
  /** Theo khoá trong i18n/index.ts, riêng tiếng Việt là `vi`. */
  files: Record<string, VideoFile>
}

export const lessons = videoCatalog.videos as Lesson[]

/** Phiên bản Koinonia dùng để quay video. */
export const videoAppVersion = videoCatalog.appVersion

/** Bản phát hành trên GitHub giữ các file video và phụ đề .srt. */
export const videoReleaseUrl = `https://github.com/quocdung2107/koinonia-site/releases/download/${videoCatalog.release}`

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

export const biblePacks: BiblePack[] = [...bundled, ...catalog.packs]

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
