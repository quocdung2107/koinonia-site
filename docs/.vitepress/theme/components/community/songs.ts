// Bài hát các hội thánh chia sẻ từ Koinonia. Đọc bảng public_songs qua REST của Supabase bằng khoá
// công khai; quyền đọc do RLS quyết định (koinonia-bible-app, supabase/migrations/). Danh sách không
// kèm lời, mở bài nào mới tải bài đó. Dữ liệu do người lạ viết: kiểm từng trường, không dùng v-html.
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

const COLUMNS = 'id,title,author,source,first_line,languages,church:churches(name,place)'

async function read<T>(params: [string, string][]): Promise<T> {
  const { supabaseUrl, supabaseKey } = site.community
  const res = await fetch(`${supabaseUrl}/rest/v1/public_songs?${new URLSearchParams(params)}`, { headers: { apikey: supabaseKey } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as T
}

/** Bản đang cho tải đã có Bộ sưu tập và chia sẻ bài chưa. */
const order = (v: string) => v.split('.').reduce((n, x) => n * 1000 + Number(x), 0)
export const inRelease = order(site.release.version) >= order(site.community.since)

/** Cùng cách bỏ dấu với cột search_text của kho. */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()

/** Một trang danh sách, xếp theo tên. `more`: còn bài phía sau. */
export async function searchSongs(query: string, offset: number, size: number) {
  const params: [string, string][] = [
    ['select', COLUMNS],
    ['order', 'title,id'],
    ['offset', String(offset)],
    ['limit', String(size + 1)]
  ]
  for (const word of fold(query).slice(0, 100).split(/\s+/)) {
    const clean = word.replace(/[\\%_*]/g, '')
    if (clean) params.push(['search_text', `ilike.*${clean}*`])
  }
  const rows = await read<Row[]>(params)
  return { rows: rows.slice(0, size), more: rows.length > size }
}

export const latestSongs = (count: number) =>
  read<Row[]>([['select', COLUMNS], ['order', 'created_at.desc,id'], ['limit', String(count)]])

const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

export async function getSong(id: string): Promise<Song> {
  const [found] = await read<{ data: Record<string, unknown> }[]>([['select', 'data'], ['id', `eq.${id}`]])
  if (!isObject(found?.data)) throw new Error('gone')
  const { hash: _hash, ...data } = found.data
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
