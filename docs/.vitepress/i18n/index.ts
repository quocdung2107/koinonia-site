import { vi, type Messages } from './vi'
import { en } from './en'

/**
 * DANH SÁCH NGÔN NGỮ CỦA SITE. Thêm một mục ở đây là có menu, thanh bên, nút
 * đổi ngôn ngữ, thẻ hreflang và trang dự phòng cho ngôn ngữ đó.
 * Hướng dẫn từng bước: HUONG-DAN-DICH.md ở gốc repo.
 */
type DeepPartial<T> = T extends (...args: any[]) => any
  ? T
  : T extends string[]
    ? string[]
    : { [K in keyof T]?: DeepPartial<T[K]> }

export interface Language {
  /** Tên hiện trên nút đổi ngôn ngữ, viết bằng chính ngôn ngữ đó. */
  label: string
  /** Mã BCP 47, đặt vào <html lang>. */
  lang: string
  /** Chỉ cần cho ngôn ngữ viết từ phải sang trái. */
  dir?: 'rtl'
  /** Trang hoặc câu chưa dịch thì lấy của ngôn ngữ này. Bỏ trống là tiếng Việt. */
  fallback?: string
  messages: DeepPartial<Messages>
}

/** Khoá `root` là bản gốc ở docs/, khoá khác là tên thư mục trong docs/. */
export const languages: Record<string, Language> = {
  root: { label: 'Tiếng Việt', lang: 'vi-VN', messages: vi },
  en: { label: 'English', lang: 'en-US', messages: en }
}

/** Ngôn ngữ này, rồi tới các ngôn ngữ dự phòng, cuối cùng luôn là bản gốc. */
export function fallbackChain(key: string): string[] {
  const chain: string[] = []
  for (let k = key; k !== 'root' && languages[k] && !chain.includes(k); k = languages[k].fallback ?? 'root') {
    chain.push(k)
  }
  return [...chain, 'root']
}

function merge(base: any, over: any): any {
  if (over === undefined) return base
  if (typeof base !== 'object' || Array.isArray(base)) return over
  const out = { ...base }
  for (const k in over) out[k] = merge(base[k], over[k])
  return out
}

const cache: Record<string, Messages> = {}

/** Toàn bộ chữ của một ngôn ngữ, câu thiếu lấy theo chuỗi dự phòng. */
export function messagesFor(key: string): Messages {
  return (cache[key] ??= fallbackChain(key).reduceRight<any>(
    (acc, k) => (acc ? merge(acc, languages[k].messages) : languages[k].messages),
    null
  ))
}

/** Những câu có trong vi.ts mà ngôn ngữ này chưa dịch, vd 'home.open'. */
export function missingMessages(key: string): string[] {
  const walk = (base: any, own: any, path: string): string[] =>
    own === undefined
      ? [path]
      : typeof base !== 'object' || Array.isArray(base)
        ? []
        : Object.keys(base).flatMap((k) => walk(base[k], own[k], path ? `${path}.${k}` : k))
  return walk(vi, languages[key].messages, '')
}

/** Các trang đang có của từng ngôn ngữ, vd { root: ['/', '/faq'], en: ['/'] }. */
export type PageMap = Record<string, string[]>

/** Ngôn ngữ đầu tiên trong chuỗi dự phòng có trang `route`; không có thì undefined. */
export function findPage(route: string, key: string, pages: PageMap): string | undefined {
  return fallbackChain(key).find((k) => pages[k]?.includes(route))
}

/** '/guide/studio' của ngôn ngữ `key` thành '/en/guide/studio'. */
export const prefixed = (route: string, key: string) => (key === 'root' ? route : `/${key}${route}`)

/**
 * Đổi link gốc ('/guide/studio#x') sang ngôn ngữ đang xem. Trang chưa dịch thì
 * giữ nguyên link tới bản dự phòng, nên không bao giờ thành link hỏng.
 */
export function localizePath(link: string, key: string, pages: PageMap): string {
  const [, route, rest] = /^([^?#]*)(.*)$/.exec(link)!
  const found = findPage(route.replace(/\.(html|md)$/, ''), key, pages)
  return found ? prefixed(route, found) + rest : link
}

/** Tách 'en/guide/studio.md' thành ngôn ngữ 'en' và trang gốc '/guide/studio'. */
export function parsePage(relativePath: string): { key: string; route: string } {
  const path = relativePath.replace(/^\//, '')
  const first = path.split('/')[0]
  const key = first !== 'root' && first in languages ? first : 'root'
  const page = key === 'root' ? path : path.slice(first.length + 1)
  return { key, route: '/' + page.replace(/(^|\/)index(\.md|\.html)?$/, '$1').replace(/\.(md|html)$/, '') }
}
