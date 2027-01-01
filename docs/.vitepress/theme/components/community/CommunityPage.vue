<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { site } from '../../../site'
import { useI18n } from '../../../i18n/useI18n'
import { lines } from '../../../data/home'
import HomeSlide from '../home/HomeSlide.vue'
import SongSheet from './SongSheet.vue'
import { firstWords, inRelease, languageName, latestSongs, searchSongs, type Row } from './songs'

/**
 * Trang Cộng đồng: bài mới lên ba màn chiếu, danh sách bài hát, lời mời đóng góp.
 * Cách nhập và chia sẻ bài nằm ở trang riêng, CommunityGuide.vue.
 */
const { t, link, lang } = useI18n()
const c = computed(() => t.value.community)

/* ---------- Ba màn chiếu ở đầu trang: bài mới nhất, chỗ trống thì mời ---------- */

const latest = ref<Row[]>([])
const waiting = ref(true)
const scenes = ['night', 'dusk', 'day'] as const

/* ---------- Danh sách ---------- */

const FIRST = 12
const NEXT = 30
const query = ref('')
const rows = ref<Row[]>([])
const more = ref(false)
const busy = ref(false)
const status = ref<'loading' | 'ready' | 'error' | 'empty'>('loading')
let request = 0

async function load(offset: number) {
  const id = ++request
  busy.value = true
  try {
    const found = await searchSongs(query.value, offset, offset ? NEXT : FIRST)
    if (id !== request) return
    rows.value = offset ? rows.value.concat(found.rows) : found.rows
    more.value = found.more
    status.value = rows.value.length ? 'ready' : 'empty'
    // Màn hình rộng luôn có một bài mở sẵn ở cột bên phải.
    if (wide.value && !offset && !rows.value.some((r) => r.id === open.value?.id)) open.value = rows.value[0]
  } catch {
    if (id === request) status.value = 'error'
  } finally {
    if (id === request) busy.value = false
  }
}
watch(query, (_value, _old, onCleanup) => {
  const timer = setTimeout(() => load(0), 350)
  onCleanup(() => clearTimeout(timer))
})

/* ---------- Bài đang mở: cột bên phải, hoặc ngay dưới tên bài trên điện thoại ---------- */

const open = ref<Row>()
const wide = ref(false)
let media: MediaQueryList | undefined
function onMedia() {
  wide.value = media!.matches
  if (wide.value && !open.value) open.value = rows.value[0]
}
const toggle = (row: Row) => (open.value = !wide.value && open.value?.id === row.id ? undefined : row)

/** Bấm một màn chiếu: tìm đúng bài đó trong danh sách và mở ra. */
async function show(row: Row) {
  open.value = row
  query.value = row.title
  await nextTick()
  document.getElementById('bai-hat')?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  })
}

onMounted(() => {
  media = window.matchMedia('(min-width: 960px)')
  media.addEventListener('change', onMedia)
  onMedia()
  load(0)
  latestSongs(3)
    .then((found) => (latest.value = found), () => {})
    .finally(() => (waiting.value = false))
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
        <input v-model="query" type="search" class="songs__search" :placeholder="c.search" :aria-label="c.search" maxlength="100" autocomplete="off" spellcheck="false" />

        <p v-if="status === 'loading'" class="songs__state" role="status">{{ c.loading }}</p>
        <p v-else-if="status === 'error'" class="songs__state" role="alert">
          {{ c.error }} <button type="button" class="link" @click="load(0)">{{ c.retry }}</button>
        </p>
        <p v-else-if="status === 'empty'" class="songs__state" role="status">
          {{ query.trim() ? c.noMatch : c.empty }}
          <a v-if="!query.trim()" :href="link('/community-guide#chia-se')">{{ c.emptyLink }}</a>
        </p>

        <div v-else class="songs" :aria-busy="busy">
          <div>
            <ul class="songs__list">
              <li v-for="row in rows" :key="row.id">
                <button type="button" class="song" :aria-expanded="wide ? undefined : open?.id === row.id" :aria-pressed="wide ? open?.id === row.id : undefined" @click="toggle(row)">
                  <strong dir="auto">{{ row.title }}</strong>
                  <span dir="auto">{{ firstWords(row.first_line) }}</span>
                  <small dir="auto">{{ about(row) }}</small>
                </button>
                <SongSheet v-if="!wide && open?.id === row.id" :row="row" />
              </li>
            </ul>
            <button v-if="more" type="button" class="btn btn--line" :disabled="busy" @click="load(rows.length)">{{ c.more }}</button>
          </div>
          <div v-if="wide && open" class="songs__side"><SongSheet :row="open" /></div>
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
