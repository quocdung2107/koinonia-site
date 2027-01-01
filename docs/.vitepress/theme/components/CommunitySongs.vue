<script setup lang="ts">
// Bài hát các hội thánh công khai từ Koinonia. Đọc bảng public_songs qua REST của Supabase bằng khoá
// công khai; quyền đọc do RLS quyết định (koinonia-bible-app, supabase/migrations/). Danh sách không
// kèm lời, bấm vào bài mới tải.
import { ref, onMounted, watch } from 'vue'
import { site } from '../../site'
import { useI18n } from '../../i18n/useI18n'

const PAGE = 30
const { t } = useI18n()

interface Row {
  id: string
  title: string
  author: string
  source: string
  first_line: string
  church: { name: string; place: string } | null
}
interface Section {
  type?: string
  number?: number
  label?: string
  lines?: Record<string, string[]>
}

const query = ref('')
const songs = ref<Row[]>([])
const more = ref(false)
const status = ref<'loading' | 'ready' | 'error' | 'empty'>('loading')
const openId = ref<string | null>(null)
const lyrics = ref('')
const song = ref<Record<string, unknown> | null>(null)
const copied = ref(false)
let request = 0

async function read<T>(params: Record<string, string> | [string, string][]): Promise<T> {
  const { supabaseUrl, supabaseKey } = site.community
  const res = await fetch(`${supabaseUrl}/rest/v1/public_songs?${new URLSearchParams(params)}`, { headers: { apikey: supabaseKey } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as T
}

/** Cùng cách bỏ dấu với cột search_text của kho. */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()

async function load(offset: number) {
  const id = ++request
  const params: [string, string][] = [
    ['select', 'id,title,author,source,first_line,church:churches(name,place)'],
    ['order', 'title,id'],
    ['offset', String(offset)],
    ['limit', String(PAGE + 1)]
  ]
  for (const word of fold(query.value).slice(0, 100).split(/\s+/).filter(Boolean)) {
    params.push(['search_text', `ilike.*${word.replace(/[\\%_*]/g, '')}*`])
  }
  try {
    const rows = await read<Row[]>(params)
    if (id !== request) return
    more.value = rows.length > PAGE
    songs.value = (offset ? songs.value : []).concat(rows.slice(0, PAGE))
    status.value = songs.value.length ? 'ready' : 'empty'
  } catch {
    if (id === request) status.value = 'error'
  }
}

/** Lời để dán vào Nhập hàng loạt: nhãn đoạn, bỏ hợp âm, chỉ ngôn ngữ chính. */
function plainLyrics(data: Record<string, unknown>): string {
  const main = Array.isArray(data.languages) ? String(data.languages[0]) : ''
  const sections = Array.isArray(data.sections) ? (data.sections as Section[]) : []
  return sections
    .map((s) => {
      const lines = s.lines?.[main] ?? Object.values(s.lines ?? {})[0] ?? []
      const names: Record<string, string> = t.value.community.sections
      const label = s.label || [names[s.type ?? ''] ?? names.verse, s.number].filter(Boolean).join(' ')
      return [`${label}:`, ...lines.map((l) => String(l).replace(/\[[^\]]*\]/g, '').trim())].join('\n')
    })
    .join('\n\n')
}

async function toggle(row: Row) {
  copied.value = false
  lyrics.value = ''
  song.value = null
  if (openId.value === row.id) return void (openId.value = null)
  openId.value = row.id
  try {
    const [found] = await read<{ data: Record<string, unknown> }[]>({ select: 'data', id: `eq.${row.id}` })
    if (openId.value !== row.id) return
    if (!found) throw new Error('gone')
    const { hash: _hash, ...data } = found.data
    song.value = data
    lyrics.value = plainLyrics(data)
  } catch {
    if (openId.value === row.id) lyrics.value = t.value.community.songError
  }
}

async function copy() {
  await navigator.clipboard.writeText(lyrics.value).then(() => (copied.value = true), () => {})
}

/** Tệp bài hát của Koinonia: Thư viện Bài hát, Nhập tệp. Giữ hợp âm, bản dịch, thứ tự hát. */
function download(row: Row) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(song.value, null, 2)], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${row.title.replace(/[\\/:*?"<>|]+/g, '').trim() || t.value.community.fileName}.ksong.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

onMounted(() => load(0))
watch(query, (_value, _old, onCleanup) => {
  const timer = setTimeout(() => load(0), 350)
  onCleanup(() => clearTimeout(timer))
})
</script>

<template>
  <section class="community-songs">
    <input v-model="query" type="search" class="search" :placeholder="t.community.search" :aria-label="t.community.search" />
    <p v-if="status === 'loading'" class="state">{{ t.community.loading }}</p>
    <p v-else-if="status === 'error'" class="state" role="alert">
      {{ t.community.error }} <button type="button" class="plain" @click="load(0)">{{ t.community.retry }}</button>
    </p>
    <p v-else-if="status === 'empty'" class="state">{{ query.trim() ? t.community.noMatch : t.community.empty }}</p>
    <ul v-else>
      <li v-for="row in songs" :key="row.id">
        <button type="button" class="row" :aria-expanded="openId === row.id" @click="toggle(row)">
          <strong dir="auto">{{ row.title }}</strong>
          <span dir="auto">{{ row.first_line }}</span>
          <small>{{ [row.author, row.source, row.church?.name].filter(Boolean).join(' · ') }}</small>
        </button>
        <div v-if="openId === row.id" class="detail">
          <pre dir="auto">{{ lyrics || t.community.loadingSong }}</pre>
          <div v-if="song" class="actions">
            <button type="button" @click="copy">{{ copied ? t.community.copied : t.community.copy }}</button>
            <button type="button" @click="download(row)">{{ t.community.download }}</button>
          </div>
        </div>
      </li>
    </ul>
    <button v-if="status === 'ready' && more" type="button" @click="load(songs.length)">{{ t.community.more }}</button>
  </section>
</template>

<style scoped>
.community-songs {
  margin: 32px 0;
}

.search {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.state {
  padding: 32px 0;
  color: var(--vp-c-text-2);
}

ul {
  margin: 16px 0;
  padding: 0;
  list-style: none;
}

li {
  margin: 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.row {
  display: grid;
  width: 100%;
  padding: 12px 4px;
  text-align: start;
}

.row:hover strong {
  color: var(--vp-c-brand-1);
}

.row span,
.row small {
  color: var(--vp-c-text-2);
}

.detail {
  padding: 4px 4px 20px;
}

.detail pre {
  margin: 0 0 12px;
  font-family: inherit;
  white-space: pre-wrap;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.actions button,
.community-songs > button {
  padding: 6px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.actions button:hover,
.community-songs > button:hover {
  border-color: var(--vp-c-brand-1);
}

.plain {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}
</style>
