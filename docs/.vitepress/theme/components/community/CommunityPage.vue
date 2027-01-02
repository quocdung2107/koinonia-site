<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { site } from '../../../site'
import { useI18n } from '../../../i18n/useI18n'
import { lines } from '../../../data/home'
import HomeSlide from '../home/HomeSlide.vue'
import SongSheet from './SongSheet.vue'
import { firstWords, inRelease, languageName, searchSongs, tidy, topSongs, type Row } from './songs'

/**
 * Trang Cộng đồng: bài mới lên ba màn chiếu, danh sách bài hát, lời mời đóng góp.
 * Cách nhập và chia sẻ bài nằm ở trang riêng, CommunityGuide.vue.
 */
const { t, link, lang } = useI18n()
const c = computed(() => t.value.community)

/* ---------- Danh sách: bài xem nhiều, hoặc kết quả của câu vừa bấm Tìm ---------- */

const latest = ref<Row[]>([])
const waiting = ref(true)
const scenes = ['night', 'dusk', 'day'] as const

const query = ref('')
/** Câu đang hiện kết quả. Trống là đang hiện bài xem nhiều. */
const searched = ref('')
const ranked = ref(false)
const found = ref<Row[]>([])
const more = ref(false)
const busy = ref(false)
const tooShort = ref(false)
const status = ref<'loading' | 'ready' | 'error' | 'empty'>('loading')
let request = 0

async function load(skip: number, term = searched.value) {
  const id = ++request
  busy.value = true
  try {
    const top = term ? undefined : await topSongs(skip)
    const page = top ?? (await searchSongs(term, skip))
    if (id !== request) return
    if (top && !skip) [latest.value, ranked.value] = [top.newest, top.ranked]
    if (!skip) picked.value = undefined
    searched.value = term
    found.value = skip ? found.value.concat(page.rows) : page.rows
    more.value = page.more
    status.value = found.value.length ? 'ready' : 'empty'
  } catch {
    if (id !== request) return
    failed = [skip, term]
    status.value = 'error'
  } finally {
    if (id === request) busy.value = waiting.value = false
  }
}
let failed: [number, string] = [0, '']
const retry = () => load(...failed)

/** Chỉ hỏi kho khi bấm Tìm hoặc Enter. Gõ thì không gửi gì. */
function search() {
  const term = tidy(query.value)
  tooShort.value = term.length === 1
  if (!tooShort.value) load(0, term)
}
// Xoá ô tìm thì quay về bài xem nhiều, lấy từ bộ nhớ của trang.
watch(query, (value) => {
  tooShort.value = false
  if (!value.trim() && (searched.value || status.value === 'error')) load(0, '')
})

/* ---------- Bài đang mở: cột bên phải, hoặc ngay dưới tên bài trên điện thoại ---------- */

const open = ref<Row>()
/** Bài bấm từ màn chiếu. Không có trong danh sách đang hiện thì đứng tạm ở đầu. */
const picked = ref<Row>()
const rows = computed(() => {
  const row = picked.value
  return row && !found.value.some((r) => r.id === row.id) ? [row, ...found.value] : found.value
})
const wide = ref(false)
let media: MediaQueryList | undefined
const onMedia = () => (wide.value = media!.matches)
const toggle = (row: Row) => (open.value = !wide.value && open.value?.id === row.id ? undefined : row)

async function show(row: Row) {
  open.value = picked.value = row
  await nextTick()
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  const place = wide.value ? document.getElementById('bai-hat') : document.getElementById(`bai-${row.id}`)
  place?.scrollIntoView({ behavior })
}

onMounted(() => {
  media = window.matchMedia('(min-width: 960px)')
  media.addEventListener('change', onMedia)
  onMedia()
  load(0)
})
onBeforeUnmount(() => media?.removeEventListener('change', onMedia))

const giveLinks = {
  song: '/community-guide#chia-se',
  feedback: '/support',
  interface: '/guide/settings#ngon-ngu-va-goi-ngon-ngu',
  website: '/support'
}

/** Slide minh hoạ cạnh mỗi lời mời. Hai slide sau là chữ nhiều thứ tiếng nên ngôn ngữ nào cũng dùng chung. */
const giveSlides = computed(() => ({
  song: { text: c.value.give.slides.song, note: c.value.give.slides.songNote, scene: 'night' as const },
  feedback: { text: c.value.give.slides.feedback, scene: 'light' as const },
  interface: { text: 'Tiếp · Next · Siguiente\n다음 · 下一步', scene: 'word' as const },
  website: { text: (['ko', 'es', 'zh'] as const).map((l) => lines.goodbye[l][0]).join('\n'), scene: 'day' as const }
}))

const about = (row: Row) =>
  [row.church?.name, (row.languages ?? []).map((l) => languageName(l, lang.value)).join(', ')].filter(Boolean).join(' · ')
</script>

<template>
  <div class="kh kc">
    <header class="part part--plum">
      <div class="wrap hero">
        <div class="hero__text">
          <h1>{{ c.title }}</h1>
          <p class="lead">{{ c.lead }}</p>
          <div class="actions">
            <a class="btn btn--coral" href="#bai-hat">{{ c.toSongs }}</a>
            <a class="btn btn--ghost" href="#dong-gop">{{ c.toGive }}</a>
          </div>
        </div>
        <ul class="stage" :aria-label="c.newest" :aria-busy="waiting">
          <li v-for="(scene, i) in scenes" :key="scene" class="stage__screen">
            <button v-if="latest[i]" type="button" class="card" @click="show(latest[i])">
              <HomeSlide :text="firstWords(latest[i].first_line) || latest[i].title" :note="latest[i].title" :scene="scene" />
            </button>
            <span v-else-if="waiting" class="card card--off" />
            <a v-else class="card card--free" :href="link('/community-guide#chia-se')"><span>{{ c.free[i] }}</span></a>
          </li>
        </ul>
      </div>
    </header>

    <section id="bai-hat" class="part part--white">
      <div class="wrap">
        <div class="songs__top">
          <h2>{{ c.songsTitle }}</h2>
          <a class="go" :href="link('/community-guide')">{{ c.guideLink }}</a>
        </div>
        <form class="songs__form" role="search" @submit.prevent="search">
          <input v-model="query" type="search" class="songs__search" :placeholder="c.search" :aria-label="c.search" maxlength="100" enterkeyhint="search" autocomplete="off" spellcheck="false" />
          <button type="submit" class="btn btn--main" :disabled="busy">{{ c.find }}</button>
        </form>
        <p v-if="tooShort" class="songs__state" role="alert">{{ c.tooShort }}</p>

        <p v-if="status === 'loading'" class="songs__state" role="status">{{ c.loading }}</p>
        <p v-else-if="status === 'error'" class="songs__state" role="alert">
          {{ c.error }} <button type="button" class="link" @click="retry">{{ c.retry }}</button>
        </p>
        <p v-else-if="status === 'empty'" class="songs__state" role="status">
          {{ searched ? c.noMatch : c.empty }}
          <a v-if="!searched" :href="link('/community-guide#chia-se')">{{ c.emptyLink }}</a>
        </p>

        <div v-else class="songs" :aria-busy="busy">
          <div>
            <p v-if="searched || ranked" class="songs__what" role="status">{{ searched ? c.resultsFor(searched) : c.mostViewed }}</p>
            <ul class="songs__list">
              <li v-for="row in rows" :id="`bai-${row.id}`" :key="row.id">
                <button type="button" class="song" :aria-expanded="wide ? undefined : open?.id === row.id" :aria-pressed="wide ? open?.id === row.id : undefined" @click="toggle(row)">
                  <strong dir="auto">{{ row.title }}</strong>
                  <span dir="auto">{{ firstWords(row.first_line) }}</span>
                  <small dir="auto">{{ about(row) }}</small>
                </button>
                <SongSheet v-if="!wide && open?.id === row.id" :row="row" />
              </li>
            </ul>
            <button v-if="more" type="button" class="btn btn--line" :disabled="busy" @click="load(found.length)">{{ c.more }}</button>
          </div>
          <div v-if="wide" class="songs__side">
            <SongSheet v-if="open" :row="open" />
            <p v-else class="sheet songs__pick">{{ c.pick }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="dong-gop" class="part part--apricot">
      <div class="wrap">
        <h2>{{ c.give.title }}</h2>
        <p class="lead">{{ c.give.text }}</p>
        <ul class="give">
          <li v-for="(g, id) in c.give.items" :key="id">
            <div class="card" aria-hidden="true"><HomeSlide v-bind="giveSlides[id]" /></div>
            <div>
              <h3>{{ g.who }}</h3>
              <p>{{ g.text }}</p>
              <p v-if="id === 'song' && !inRelease" class="soon">{{ c.notYet(site.release.version, site.community.since) }}</p>
              <a class="go" :href="link(giveLinks[id])">{{ g.link }}</a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
