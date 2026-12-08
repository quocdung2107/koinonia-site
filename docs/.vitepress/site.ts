export const site = {
  app: {
    name: "Koinonia Bible",
    slogan: "Đọc Kinh Thánh, soạn bài và trình chiếu cho Hội Thánh",
    description:
      "Ứng dụng máy tính miễn phí để đọc Kinh Thánh, soạn bài giảng và vận hành trình chiếu nhiều màn hình trong buổi nhóm."
  },

  release: {
    version: "3.1.0",
    date: "2026-12-07",
    platform: "Windows · macOS · Linux",
    // Các file cài của bản 3.1.0 (tên file trên trang Releases).
    files: [
      { os: "Windows", kind: "Trình cài MSI (x64)", file: "Koinonia-Bible-3.1.0-x64.msi" },
      { os: "macOS", kind: "Ảnh đĩa DMG (x64)", file: "Koinonia-Bible-3.1.0-mac-x64.dmg" },
      { os: "macOS", kind: "Gói ZIP (x64)", file: "Koinonia-Bible-3.1.0-mac-x64.zip" },
      { os: "Linux", kind: "AppImage (x86_64)", file: "Koinonia-Bible-3.1.0-linux-x86_64.AppImage" },
      { os: "Linux", kind: "Gói .deb (amd64)", file: "Koinonia-Bible-3.1.0-linux-amd64.deb" }
    ]
  },

  links: {
    github: "https://github.com/quocdung2107/koinonia-site/releases/latest",
    download:
      "https://github.com/quocdung2107/koinonia-site/releases/latest",
    docs: "/guide/getting-started",
    // Trang Koinonia trên Microsoft Store. Để trống thì trang Tải xuống
    // không hiện nút Store.
    msStore: "https://apps.microsoft.com/detail/9N0ZHC3CM1D2"
  },

  // Giai đoạn 1 — trang /community đọc trực tiếp bảng "songs" qua
  // Supabase REST API (PostgREST), dùng ANON KEY (chỉ có quyền đọc nhờ
  // RLS policy "read_public" — xem supabase/001_songs_raw.sql).
  // KHÔNG bao giờ điền service_role key vào đây, vì file này chạy ở
  // trình duyệt của người xem web (public).
  community: {
    supabaseUrl: "https://YOUR_PROJECT_REF.supabase.co",
    supabaseAnonKey: "YOUR_SUPABASE_ANON_KEY",
    table: "songs"
  },

  license: "MIT"
}
