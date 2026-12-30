import { defineConfig } from "vitepress";
import { messagesFor } from "./i18n";
import { alternateLinks, buildLocales, localizeMarkdownLinks, reportTranslations } from "./i18n/vitepress";

const base = "/koinonia-site/";
const siteUrl = "https://quocdung2107.github.io/koinonia-site";

// Menu, thanh bên và mọi chữ theo ngôn ngữ nằm trong thư mục i18n/.
// Thêm ngôn ngữ mới: xem HUONG-DAN-DICH.md.
export default defineConfig({
  lang: "vi-VN",

  title: "Koinonia Bible",
  base,
  head: [
    ["link", { rel: "icon", href: "/koinonia-site/favicon.ico" }],
    ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
    ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
    [
      "link",
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,600..900&family=Be+Vietnam+Pro:wght@400;500;600;700&family=Big+Shoulders+Display:wght@700;800;900&family=JetBrains+Mono:wght@500&display=swap",
      },
    ],
  ],
  description: messagesFor("root").site.description,

  lastUpdated: true,

  locales: buildLocales(base),
  markdown: { config: localizeMarkdownLinks },
  transformHead: ({ pageData }) => alternateLinks(pageData.relativePath, siteUrl),
  buildEnd: reportTranslations,

  themeConfig: {
    logo: "/images/Logo-1.svg",

    siteTitle: "Koinonia Bible",

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/quocdung2107/koinonia-site/releases/latest",
      },
    ],
  },
});
