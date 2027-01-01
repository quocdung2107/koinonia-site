import type { Messages } from "./i18n/vi";

export const site = {
  app: {
    name: "Koinonia Bible",
    slogan: "Đọc Kinh Thánh, soạn bài và trình chiếu cho Hội Thánh",
    description:
      "Ứng dụng máy tính miễn phí để đọc Kinh Thánh, soạn bài giảng và vận hành trình chiếu nhiều màn hình trong buổi nhóm."
  },

  release: {
    version: "3.4.0",
    date: "2027-01-01",
    platform: "Windows · macOS · Linux",
    // Các file cài của bản 3.4.0 (tên file trên trang Releases).
    // Tên hiện của mỗi `kind` nằm ở download.kinds trong i18n/vi.ts.
    files: [
      { os: "Windows", kind: "msi", file: "Koinonia-Bible-3.4.0-x64.msi" },
      { os: "macOS", kind: "dmgArm", file: "Koinonia-Bible-3.4.0-mac-arm64.dmg" },
      { os: "macOS", kind: "dmg", file: "Koinonia-Bible-3.4.0-mac-x64.dmg" },
      { os: "Linux", kind: "appimage", file: "Koinonia-Bible-3.4.0-linux-x86_64.AppImage" },
      { os: "Linux", kind: "deb", file: "Koinonia-Bible-3.4.0-linux-amd64.deb" }
    ] as { os: string; kind: keyof Messages["download"]["kinds"]; file: string }[]
  },

  links: {
    macFallback: { version: "3.1.0", url: "https://github.com/quocdung2107/koinonia-site/releases/tag/v3.1.0" },
    github: "https://github.com/quocdung2107/koinonia-site/releases/latest",
    download:
      "https://github.com/quocdung2107/koinonia-site/releases/latest",
    docs: "/guide/getting-started",
    // Trang Koinonia trên Microsoft Store. Để trống thì trang Tải xuống
    // không hiện nút Store.
    msStore: "https://apps.microsoft.com/detail/9N0ZHC3CM1D2"
  },

  // Trang /community đọc bài hát các hội thánh chia sẻ từ app, trong kho Supabase của Koinonia.
  // Đây là khoá CÔNG KHAI, chỉ đọc được những gì RLS cho phép. Không bao giờ đặt khoá secret hay
  // service_role vào đây, vì tệp này chạy ở trình duyệt của người xem.
  community: {
    supabaseUrl: "https://zaivqiejqbcrvspuojkp.supabase.co",
    supabaseKey: "sb_publishable_rWEXK1gfe9jLOExHU9SWzQ_QiU9Fq-D",
    // Bản Koinonia đầu tiên có Bộ sưu tập, nhập tệp bài hát và chia sẻ bài. Khi release.version ở trên
    // tới bản này thì các dòng "Có từ Koinonia …" ở trang Cộng đồng tự ẩn, không phải sửa gì thêm.
    since: "3.4.0"
  },

  license: "MIT"
}
