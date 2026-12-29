import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "vi-VN",

  title: "Koinonia Bible",
  base: "/koinonia-site/",
  head: [
    ["link", { rel: "icon", href: "/koinonia-site/favicon.ico" }],
    ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
    ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
    [
      "link",
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Big+Shoulders+Display:wght@700;800;900&family=JetBrains+Mono:wght@500&display=swap",
      },
    ],
  ],
  description: "Koinonia Bible: đọc Kinh Thánh, soạn bài và trình chiếu nhiều màn hình cho Hội Thánh. Miễn phí cho Windows, macOS và Linux.",

  lastUpdated: true,

  themeConfig: {
    logo: "/images/Logo-1.svg",

    siteTitle: "Koinonia Bible",

    outline: { label: "Trên trang này" },
    lastUpdated: { text: "Cập nhật lần cuối" },
    docFooter: { prev: "Trang trước", next: "Trang sau" },
    returnToTopLabel: "Lên đầu trang",
    sidebarMenuLabel: "Mục lục",
    darkModeSwitchLabel: "Giao diện",

    nav: [
      {
        text: "Trang chủ",
        link: "/",
      },

      {
        text: "Tải xuống",
        link: "/download",
      },

      {
        text: "Sản phẩm",
        activeMatch: "/products/",
        items: [
          { text: "Làm quen từng bước", link: "/products/" },
          { text: "Kinh Thánh theo ngôn ngữ", link: "/products/bibles" },
          { text: "Bài hát mẫu có kịch bản", link: "/products/slides" },
          { text: "Video hướng dẫn", link: "/products/videos" },
        ],
      },

      {
        text: "Hướng dẫn",
        link: "/guide/getting-started",
      },

      {
        text: "Cộng đồng",
        link: "/community",
      },

      {
        text: "FAQ",
        link: "/faq",
      },

      {
        text: "Hỗ trợ",
        link: "/support",
      },

      {
        text: "GitHub",
        link: "https://github.com/quocdung2107/koinonia-site",
      },
    ],

    sidebar: {
      "/guide/": [
        {
          text: "Bắt đầu",
          items: [
            { text: "Cài đặt & bắt đầu", link: "/guide/getting-started" },
            { text: "Bản đồ ứng dụng", link: "/guide/app-map" },
          ],
        },
        {
          text: "Kinh Thánh & soạn bài",
          items: [
            { text: "Đọc Kinh Thánh", link: "/guide/reader" },
            { text: "Tìm kiếm", link: "/guide/search" },
            { text: "Ghi chú & Chủ đề", link: "/guide/notes" },
            { text: "Sổ tay", link: "/guide/notebook" },
            { text: "Bản dịch Kinh Thánh", link: "/guide/bible-data" },
          ],
        },
        {
          text: "Soạn slide",
          items: [
            { text: "Phiên", link: "/guide/projects" },
            { text: "Studio", link: "/guide/studio" },
            { text: "Thêm nội dung", link: "/guide/content" },
            { text: "Bố cục & Chủ đề", link: "/guide/design" },
            { text: "Lớp & Định dạng", link: "/guide/slides" },
            { text: "Hoạt cảnh & Chuyển cảnh", link: "/guide/animation" },
            { text: "Nền động", link: "/guide/backgrounds" },
            { text: "Nhóm & Khóa Nhóm", link: "/guide/groups" },
            { text: "Thư viện Mẫu", link: "/guide/model-library" },
          ],
        },
        {
          text: "Trình chiếu",
          items: [
            { text: "Màn hình xuất & Luồng", link: "/guide/outputs" },
            { text: "Cửa sổ Điều khiển", link: "/guide/controller" },
            { text: "Lớp phủ", link: "/guide/overlays" },
            { text: "Kịch bản chạy theo Nhóm", link: "/guide/group-playback" },
            { text: "Điều khiển bằng điện thoại", link: "/guide/remote" },
            { text: "Checklist buổi nhóm", link: "/guide/service-checklist" },
          ],
        },
        {
          text: "Tham khảo",
          items: [
            { text: "Cài đặt", link: "/guide/settings" },
            { text: "Xử lý sự cố", link: "/guide/troubleshooting" },
          ],
        },
      ],

      "/": [],
    },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/quocdung2107/koinonia-site/releases/latest",
      },
    ],

    footer: {
      message:
        '<a href="/koinonia-site/support">Hỗ trợ</a> · <a href="/koinonia-site/privacy">Quyền riêng tư</a> · <a href="/koinonia-site/terms">Điều khoản sử dụng</a>',

      copyright: "Copyright © 2026 Koinonia Bible",
    },
  },
});
