// Bài hát các hội thánh chia sẻ từ Koinonia, đọc từ kho Supabase qua ba hàm: song_top, song_search,
// song_open (koinonia-bible-app, supabase/migrations/). Kho cộng lượt xem và lượt tìm ngay trong lần
// trả lời, trang không phải gửi thêm yêu cầu nào. Quyền đọc vẫn do RLS quyết định.
// Dữ liệu do người lạ viết: kiểm từng trường, không dùng v-html.
import { site } from '../../../site'

export interface Row {
  id: string
  title: string
  author: string
  source: string
  first_line: string
  languages: string[]
  church: { name: string; place: string } | null
}
export interface Section {
  type: string
  number?: number
  label: string
  lines: Record<string, string[]>
}
export interface Song {
  languages: string[]
  sections: Section[]
  /** Nguyên bản để ghi ra tệp .ksong.json. */
  data: Record<string, unknown>
}

/** Các câu đã hỏi, nhớ tới khi đóng trang hoặc F5. Không ghi xuống máy để bài bị gỡ không nằm lại. */
const KEEP = 10 * 60_000
const kept = new Map<string, { at: number; answer: Promise<unknown> }>()

/**
 * Gọi một hàm trong kho. Mở trang dùng GET với khoá nằm trong địa chỉ, để trình duyệt không phải gửi thêm
 * một yêu cầu OPTIONS. Mở bài và tìm có ghi lượt nên phải là POST.
 */
function call<T>(method: 'GET' | 'POST', name: string, args: Record<string, string | number>): Promise<T> {
  const key = `${name} ${JSON.stringify(args)}`
  const old = kept.get(key)
  if (old && Date.now() - old.at < KEEP) return old.answer as Promise<T>

  const { supabaseUrl, supabaseKey } = site.community
  const url = `${supabaseUrl}/rest/v1/rpc/${name}`
  const sent =
    method === 'GET'
      ? fetch(`${url}?${new URLSearchParams({ ...args, apikey: supabaseKey } as Record<string, string>)}`)
      : fetch(url, { method, headers: { apikey: supabaseKey, 'content-type': 'application/json' }, body: JSON.stringify(args) })
  const answer = sent.then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.json() as Promise<T>
  })
  kept.set(key, { at: Date.now(), answer })
  answer.catch(() => kept.delete(key))
  return answer
}

/** Bản đang cho tải đã có Bộ sưu tập và chia sẻ bài chưa. */
const order = (v: string) => v.split('.').reduce((n, x) => n * 1000 + Number(x), 0)
export const inRelease = order(site.release.version) >= order(site.community.since)

/** Số bài mỗi lần tải. Kho trả dư một bài để biết phía sau còn nữa không. */
export const PAGE = 10
const page = (rows: Row[]) => ({ rows: rows.slice(0, PAGE), more: rows.length > PAGE })

/** Bài được xem nhiều trong 30 ngày. `newest`: ba bài mới nhất. `ranked`: kho đã có lượt xem để xếp. */
export async function topSongs(skip: number) {
  const found = await call<{ rows: Row[]; newest: Row[] | null; ranked: boolean }>('GET', 'song_top', { skip })
  return { ...page(found.rows), newest: found.newest ?? [], ranked: found.ranked }
}

/** Chữ người dùng gõ, gọn khoảng trắng. */
export const tidy = (s: string) => s.normalize('NFC').trim().replace(/\s+/g, ' ')

/** Tìm trong tên bài, tác giả và lời. Kho tự bỏ dấu và ghi lại câu tìm. */
export const searchSongs = async (words: string, skip: number) => page(await call<Row[]>('POST', 'song_search', { q: words.toLowerCase(), skip }))

const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

export async function getSong(id: string): Promise<Song> {
  const found = await call<unknown>('POST', 'song_open', { song: id })
  if (!isObject(found)) throw new Error('gone')
  const { hash: _hash, ...data } = found
  const sections = (Array.isArray(data.sections) ? data.sections : []).filter(isObject).map((s): Section => ({
    type: typeof s.type === 'string' ? s.type : 'verse',
    number: typeof s.number === 'number' ? s.number : undefined,
    label: typeof s.label === 'string' ? s.label : '',
    lines: Object.fromEntries(Object.entries(isObject(s.lines) ? s.lines : {}).map(([lang, lines]) => [lang, strings(lines)]))
  }))
  const inLyrics = [...new Set(sections.flatMap((s) => Object.keys(s.lines)))]
  const languages = strings(data.languages).filter((l) => inLyrics.includes(l))
  return { languages: languages.length ? languages : inLyrics, sections, data }
}

const CHORD = /\[([^\]]*)\]/

/** "Ngợi [E]ca Chúa" → [{ text: 'Ngợi ' }, { chord: 'E', text: 'ca Chúa' }] */
export function chunks(line: string): { chord?: string; text: string }[] {
  const parts = line.split(CHORD)
  const out: { chord?: string; text: string }[] = parts[0] ? [{ text: parts[0] }] : []
  for (let i = 1; i < parts.length; i += 2) out.push({ chord: parts[i], text: parts[i + 1] })
  return out
}
export const hasChords = (song: Song) => song.sections.some((s) => Object.values(s.lines).some((ls) => ls.some((l) => CHORD.test(l))))
export const withoutChords = (line: string) => line.replace(/\[[^\]]*\]/g, '').replace(/ {2,}/g, ' ').trim()

/** Dòng đầu để chiếu lên màn hình: bỏ số thứ tự phiên khúc và hợp âm. */
export const firstWords = (line: string) => withoutChords(line).replace(/^\d+\s*[.)]\s*/, '')

export const sectionName = (s: Section, names: Record<string, string>) =>
  s.label || [names[s.type] ?? names.verse, s.number].filter(Boolean).join(' ')

/** Lời một ngôn ngữ để dán vào Nhập hàng loạt: có nhãn đoạn, bỏ hợp âm. */
export const plainLyrics = (song: Song, lang: string, names: Record<string, string>) =>
  song.sections
    .filter((s) => s.lines[lang]?.length)
    .map((s) => [`${sectionName(s, names)}:`, ...s.lines[lang].map(withoutChords)].join('\n'))
    .join('\n\n')

/** Tên ngôn ngữ viết bằng ngôn ngữ của trang; mã lạ thì để nguyên mã. */
export function languageName(code: string, pageLang: string) {
  try {
    const name = new Intl.DisplayNames([pageLang], { type: 'language' }).of(code) ?? code
    return name[0].toLocaleUpperCase(pageLang) + name.slice(1)
  } catch {
    return code
  }
}
