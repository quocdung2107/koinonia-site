import type { DefaultTheme, HeadConfig, LocaleConfig, MarkdownRenderer } from 'vitepress'
import { findPage, languages, localizePath, messagesFor, missingMessages, parsePage, prefixed } from './index'
import { docsDir, listPages } from './pages'
import { printStatus, translationStatus } from '../../../tools/i18n.mjs'

/** Phần nối lớp ngôn ngữ vào config.ts của VitePress. */

const repo = 'https://github.com/quocdung2107/koinonia-site'

/** Menu và thanh bên khai báo một lần cho mọi ngôn ngữ; chữ lấy từ messages. */
function themeConfig(key: string, base: string): DefaultTheme.Config {
  const t = messagesFor(key)
  const pages = listPages()

  const item = (text: string, route: string) => {
    const found = findPage(route, key, pages) ?? 'root'
    // Trang chưa dịch vẫn nằm trong menu, kèm mã ngôn ngữ mà nó sẽ mở ra.
    const mark = found === key ? '' : ` (${languages[found].lang.slice(0, 2).toUpperCase()})`
    return { text: text + mark, link: localizePath(route, key, pages) }
  }
  const footerLink = (text: string, route: string) =>
    `<a href="${base.slice(0, -1)}${localizePath(route, key, pages)}">${text}</a>`

  return {
    outline: { label: t.ui.outline },
    lastUpdated: { text: t.ui.lastUpdated },
    docFooter: { prev: t.ui.prev, next: t.ui.next },
    returnToTopLabel: t.ui.returnToTop,
    sidebarMenuLabel: t.ui.sidebarMenu,
    darkModeSwitchLabel: t.ui.darkMode,
    lightModeSwitchTitle: t.ui.lightModeTitle,
    darkModeSwitchTitle: t.ui.darkModeTitle,
    langMenuLabel: t.ui.langMenu,
    skipToContentLabel: t.ui.skipToContent,

    nav: [
      item(t.nav.home, '/'),
      item(t.nav.download, '/download'),
      {
        text: t.nav.products,
        activeMatch: prefixed('/products/', key),
        items: [
          item(t.nav.productsStart, '/products/'),
          item(t.nav.productsBibles, '/products/bibles'),
          item(t.nav.productsSlides, '/products/slides'),
          item(t.nav.productsVideos, '/products/videos')
        ]
      },
      item(t.nav.guide, '/guide/getting-started'),
      { ...item(t.nav.community, '/community'), activeMatch: `^${prefixed('/community', key)}` },
      item(t.nav.faq, '/faq'),
      item(t.nav.support, '/support'),
      { text: 'GitHub', link: repo }
    ],

    sidebar: {
      [prefixed('/guide/', key)]: [
        {
          text: t.sidebar.start,
          items: [
            item(t.sidebar.gettingStarted, '/guide/getting-started'),
            item(t.sidebar.appMap, '/guide/app-map')
          ]
        },
        {
          text: t.sidebar.bible,
          items: [
            item(t.sidebar.reader, '/guide/reader'),
            item(t.sidebar.search, '/guide/search'),
            item(t.sidebar.notes, '/guide/notes'),
            item(t.sidebar.notebook, '/guide/notebook'),
            item(t.sidebar.bibleData, '/guide/bible-data')
          ]
        },
        {
          text: t.sidebar.slidesGroup,
          items: [
            item(t.sidebar.projects, '/guide/projects'),
            item(t.sidebar.studio, '/guide/studio'),
            item(t.sidebar.content, '/guide/content'),
            item(t.sidebar.songs, '/guide/songs'),
            item(t.sidebar.design, '/guide/design'),
            item(t.sidebar.slides, '/guide/slides'),
            item(t.sidebar.animation, '/guide/animation'),
            item(t.sidebar.backgrounds, '/guide/backgrounds'),
            item(t.sidebar.groups, '/guide/groups'),
            item(t.sidebar.modelLibrary, '/guide/model-library')
          ]
        },
        {
          text: t.sidebar.presenting,
          items: [
            item(t.sidebar.outputs, '/guide/outputs'),
            item(t.sidebar.controller, '/guide/controller'),
            item(t.sidebar.liveNotes, '/guide/live-notes'),
            item(t.sidebar.overlays, '/guide/overlays'),
            item(t.sidebar.groupPlayback, '/guide/group-playback'),
            item(t.sidebar.remote, '/guide/remote'),
            item(t.sidebar.checklist, '/guide/service-checklist')
          ]
        },
        {
          text: t.sidebar.reference,
          items: [
            item(t.sidebar.settings, '/guide/settings'),
            item(t.sidebar.troubleshooting, '/guide/troubleshooting')
          ]
        }
      ],

      [prefixed('/', key)]: []
    },

    footer: {
      message: [
        footerLink(t.footer.support, '/support'),
        footerLink(t.footer.privacy, '/privacy'),
        footerLink(t.footer.terms, '/terms')
      ].join(' · '),
      copyright: 'Copyright © 2026 Koinonia Bible'
    }
  }
}

export function buildLocales(base: string): LocaleConfig<DefaultTheme.Config> {
  return Object.fromEntries(
    Object.entries(languages).map(([key, { label, lang, dir }]) => [
      key,
      {
        label,
        lang,
        dir,
        description: messagesFor(key).site.description,
        themeConfig: themeConfig(key, base)
      }
    ])
  )
}

/**
 * Trong bản dịch, link nội bộ viết y như bản gốc ([Studio](/guide/studio)).
 * Bước này đổi sang /en/guide/studio nếu trang đã dịch, còn chưa thì để trỏ về
 * bản dự phòng.
 */
export function localizeMarkdownLinks(md: MarkdownRenderer) {
  md.core.ruler.push('koinonia-localize-links', (state) => {
    const { key } = parsePage(state.env.relativePath ?? '')
    if (key === 'root') return
    const pages = listPages()
    for (const block of state.tokens) {
      for (const token of block.children ?? []) {
        const href = token.type === 'link_open' && token.attrGet('href')
        if (href && href.startsWith('/')) token.attrSet('href', localizePath(href, key, pages))
      }
    }
  })
}

/** <link rel="alternate" hreflang> để công cụ tìm kiếm đưa đúng bản theo ngôn ngữ. */
export function alternateLinks(relativePath: string, siteUrl: string): HeadConfig[] {
  if (relativePath === '404.md') return []
  const { route } = parsePage(relativePath)
  const pages = listPages()
  const url = (key: string) => siteUrl + prefixed(route, key) + (route.endsWith('/') ? '' : '.html')
  const available = Object.keys(languages).filter((k) => pages[k].includes(route))
  if (available.length < 2) return []

  // Tên thư mục cũng là mã ngôn ngữ (en, es, pt-br); bản gốc lấy phần đầu của vi-VN.
  const code = (k: string) => (k === 'root' ? languages[k].lang.split('-')[0] : k)
  const links = available.map((k): [string, string] => [code(k), url(k)])
  // Người đọc không dùng ngôn ngữ nào ở trên thì mở bản tiếng Anh.
  links.push(['x-default', url(available.includes('en') ? 'en' : 'root')])
  return links.map(([hreflang, href]) => ['link', { rel: 'alternate', hreflang, href }])
}

/** In ra cuối mỗi lần build: trang nào chưa dịch, trang nào đã cũ, câu nào thiếu. */
export function reportTranslations() {
  const keys = Object.keys(languages).filter((k) => k !== 'root')
  for (const key of keys) {
    printStatus(key, { ...translationStatus(docsDir, key, keys), messages: missingMessages(key) })
  }
}
