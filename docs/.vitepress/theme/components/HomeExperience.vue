<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { site } from '../../site'
import { useI18n } from '../../i18n/useI18n'
import {
  fold, lines, searchVerses, song, splitSong, steps, tvLanguages,
  type FlowAction, type ScreenId, type Step, type Tongue
} from '../../data/home'
import videos from '../../data/videos.json'
import HomeSlide from './home/HomeSlide.vue'
import { drawHall, type Box } from './home/hall'

/**
 * Trang chủ: người xem ngồi vào bàn máy của một buổi nhóm và tự bấm Tiếp.
 *
 * - Nội dung buổi nhóm (câu Kinh Thánh, bài hát, việc của từng màn): data/home.ts
 * - Mọi chữ khác, theo ngôn ngữ của trang: `home` trong i18n/vi.ts, i18n/en.ts
 * - Tranh hội trường: home/hall.ts, vẽ lại mỗi khi khung đổi cỡ
 *
 * Chữ và slide nằm sẵn trong HTML lúc dựng site; chỉ tranh và nút bấm cần JS.
 */
const { t, link, lang } = useI18n()
const h = computed(() => t.value.home)

/* ---------- Buổi nhóm ---------- */

/** Màn chính theo ngôn ngữ của trang; trang chưa có câu Kinh Thánh thì dùng tiếng Anh. */
const mainTongue = computed<Tongue>(() => {
  const code = lang.value.split('-')[0]
  return tvLanguages.some((l) => l.code === code) ? (code as Tongue) : 'en'
})
const picked = ref<{ left?: Tongue; right?: Tongue }>({})
const left = computed<Tongue>({
  get: () => picked.value.left ?? (mainTongue.value === 'en' ? 'es' : 'en'),
  set: (v) => (picked.value.left = v)
})
const right = computed<Tongue>({
  get: () => picked.value.right ?? 'ko',
  set: (v) => (picked.value.right = v)
})

const at = ref(0)
const current = computed(() => steps[at.value])

interface Shown { text: string; note?: string; lang?: string; title?: boolean; scene: Step['scene'] }

/** Màn `screen` hiện gì ở bước `step`: đúng luật Sao chiếu, Giữ nguyên, Slide khác. */
function shown(step: Step, screen: ScreenId): Shown {
  if (screen === 'band') {
    if (step.id === 'song' || step.id === 'john') return { text: song.next, note: h.value.hall.nextLine, lang: 'en', scene: 'night' }
    return { text: step.id === 'goodbye' ? h.value.hall.thanks : h.value.hall.prepare, scene: step.bandScene }
  }
  if (step.id === 'song') return { text: song.now, note: song.author, lang: 'en', scene: step.scene }
  const tongue = screen === 'main' ? mainTongue.value : screen === 'left' ? left.value : right.value
  const [text, note] = lines[step.id][tongue]
  return { text, note, lang: tongue, title: step.id === 'welcome' || step.id === 'goodbye', scene: step.scene }
}

const caption = computed(() => {
  const { id } = current.value
  const { tongues, hall } = h.value
  return id === 'genesis'
    ? hall.genesis(tongues[mainTongue.value], tongues[left.value], tongues[right.value])
    : hall[id]
})

/* ---------- Tranh hội trường ---------- */

const hallEl = ref<HTMLElement | null>(null)
const barEl = ref<HTMLElement | null>(null)
const picture = ref('')
const view = ref('0 0 100 100')
const wide = ref(false)
const place = ref<{ main?: Box; left?: Box; right?: Box }>({})
const px = (b?: Box) => (b ? { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px` } : undefined)
const pickAt = (b?: Box) => (b ? { left: `${b.x}px`, top: `${b.y + (b.w * 9) / 16 + 6}px`, width: `${b.w}px` } : undefined)

const light = computed(() => {
  const r = current.value.room
  return { '--shade': r.shade, '--dark': r.dark, '--sun': r.sun, '--glow': r.glow, '--tint': r.tint }
})

function draw() {
  const el = hallEl.value
  // Khung chưa hiện (rộng 0) thì đừng vẽ: vòng lặp xếp ghế sẽ không bao giờ dừng.
  if (!el || el.clientWidth < 50 || el.clientHeight < 50) return
  const hall = drawHall(el.clientWidth, el.clientHeight)
  view.value = `0 0 ${el.clientWidth} ${el.clientHeight}`
  picture.value = hall.svg
  place.value = hall
  wide.value = !hall.narrow
}

/* ---------- Nút Tiếp, Lùi: hết buổi nhóm thì đi tiếp xuống trang ---------- */

const root = ref<HTMLElement | null>(null)
const slim = ref(false)
const atEnd = ref(false)
const parts = () => [...(root.value?.querySelectorAll<HTMLElement>('section[data-part]') ?? [])]
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const navHeight = () => (window.innerWidth >= 960 ? 64 : 0)
const go = (el?: HTMLElement) =>
  window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY - navHeight() + 1 : 0, behavior: calm() ? 'auto' : 'smooth' })

function next() {
  if (!slim.value) {
    if (at.value < steps.length - 1) at.value++
    else go(parts()[0])
    return
  }
  if (atEnd.value) {
    at.value = 0
    return go()
  }
  go(parts().find((p) => p.getBoundingClientRect().top > navHeight() + 40))
}

function prev() {
  if (!slim.value) at.value = Math.max(0, at.value - 1)
  else go(parts().reverse().find((p) => p.getBoundingClientRect().top < navHeight() - 40))
}

function replay(i: number) {
  at.value = i
}

function onScroll() {
  const el = hallEl.value
  if (!el) return
  slim.value = el.getBoundingClientRect().bottom < window.innerHeight * 0.45
  const last = parts().at(-1)
  atEnd.value = !!last && last.getBoundingClientRect().top < window.innerHeight * 0.5
}

function onKey(e: KeyboardEvent) {
  if (slim.value || e.altKey || e.ctrlKey || e.metaKey) return
  if ((e.target as HTMLElement).closest('input, textarea, select, [role="tablist"]')) return
  if (e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowLeft') prev()
}

/* ---------- Thử bài hát ---------- */

const lyrics = ref(song.sample)
const slides = computed(() => splitSong(lyrics.value))
const SHOW = 4

/* ---------- Thử tìm câu ---------- */

const verses = computed(() => searchVerses[mainTongue.value] ?? searchVerses.en!)
const typed = ref<string>()
const query = computed({ get: () => typed.value ?? h.value.prepare.bible.sample, set: (v) => (typed.value = v) })
const words = computed(() => fold(query.value).split(/\s+/).filter(Boolean))
const matches = (word: string) => words.value.some((w) => fold(word).startsWith(w))
const hasPhrase = (text: string) => fold(text).includes(words.value.join(' '))
const found = computed(() =>
  words.value.length
    ? verses.value
        .filter(([text]) => {
          const inVerse = fold(text).split(/[^\p{L}\d-]+/u)
          return words.value.every((w) => inVerse.some((v) => v.startsWith(w)))
        })
        // Câu có đúng cụm vừa gõ đứng trước câu chỉ có đủ các chữ.
        .sort((a, b) => Number(hasPhrase(b[0])) - Number(hasPhrase(a[0])))
        .slice(0, 3)
    : []
)
const chosen = ref<string>()
const verse = computed(() => found.value.find(([, r]) => r === chosen.value) ?? found.value[0])
/** Tách câu thành chữ và khoảng trống để tô chữ khớp, không dùng v-html. */
const pieces = (text: string) => text.split(/([\p{L}\d-]+)/u)

/* ---------- Bài giảng, điện thoại, tải về ---------- */

const sermonVerse = computed(() => (searchVerses[mainTongue.value] ?? searchVerses.en!)[0])

type Role = 'pastor' | 'band' | 'interpreter'
const role = ref<Role>('pastor')
const roleShows = computed(() => {
  const [i, screen]: [number, ScreenId] =
    role.value === 'pastor' ? [3, 'main'] : role.value === 'band' ? [2, 'band'] : [3, 'left']
  return shown(steps[i], screen)
})

const copied = ref(false)
const address = ref('')
async function copyLink() {
  const url = new URL(link('/download'), window.location.origin).href
  try {
    await navigator.clipboard.writeText(url)
    copied.value = true
  } catch {
    address.value = url
  }
}

const flowName = (s: Step, screen: ScreenId) =>
  screen === 'main' ? h.value.flow.kinds[s.id] : h.value.flow.actions[s.flow[screen] as FlowAction]
const columns: ScreenId[] = ['main', 'left', 'right', 'band']
/** Ảnh chụp app thật, mỗi ngôn ngữ một bộ; ngôn ngữ chưa có ảnh thì dùng bộ tiếng Anh. */
const shot = (name: string) =>
  withBase(`/images/3.4/${mainTongue.value === 'vi' ? 'vi' : 'en'}/${name}.webp`)

let watcher: ResizeObserver | undefined
onMounted(async () => {
  await nextTick()
  watcher = new ResizeObserver(draw)
  watcher.observe(hallEl.value!)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  watcher?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div ref="root" class="kh">
    <section ref="hallEl" class="hall" :class="{ 'is-singing': current.room.sing, 'is-wide': wide }" :style="light" :aria-label="h.hall.label">
      <svg class="hall__room" :viewBox="view" aria-hidden="true" v-html="picture" />

      <div v-for="screen in (['main', 'left', 'right'] as const)" :key="screen" class="screen" :class="`screen--${screen}`" :style="px(place[screen])">
        <div v-for="(s, i) in steps" :key="s.id" class="screen__slide" :class="{ 'is-on': i === at }" :aria-hidden="i !== at">
          <HomeSlide v-bind="shown(s, screen)" :tag="screen === 'main' && i === 0 ? 'h1' : undefined" />
        </div>
      </div>

      <label v-for="side in (['left', 'right'] as const)" :key="side" class="tongue" :class="`tongue--${side}`" :style="pickAt(place[side])">
        <span class="kh-hide">{{ h.hall[side] }}</span>
        <select v-if="side === 'left'" v-model="left">
          <option v-for="l in tvLanguages" :key="l.code" :value="l.code">{{ l.name }}</option>
        </select>
        <select v-else v-model="right">
          <option v-for="l in tvLanguages" :key="l.code" :value="l.code">{{ l.name }}</option>
        </select>
      </label>
    </section>

    <section data-part class="part part--apricot">
      <div class="wrap about">
        <h2>{{ h.about.title }}</h2>
        <p class="lead">{{ h.about.text }}</p>
        <ul class="facts">
          <li v-for="f in h.about.facts" :key="f">{{ f }}</li>
        </ul>
      </div>
    </section>

    <section data-part class="part part--white">
      <div class="wrap">
        <h2>{{ h.prepare.title }}</h2>
        <p class="lead">{{ h.prepare.text }}</p>

        <div class="try">
          <div class="try__text">
            <h3>{{ h.prepare.song.title }}</h3>
            <p>{{ h.prepare.song.text }}</p>
          </div>
          <div class="try__in">
            <label for="kh-song">{{ h.prepare.song.input }}</label>
            <textarea id="kh-song" v-model="lyrics" rows="10" maxlength="4000" spellcheck="false" />
            <small>{{ h.prepare.song.hint }}</small>
          </div>
          <div class="try__out" aria-live="polite">
            <div class="deck">
              <div v-for="(s, i) in slides.slice(0, SHOW)" :key="i" class="card"><HomeSlide :text="s" scene="night" /></div>
            </div>
            <p v-if="slides.length > SHOW" class="more">{{ h.prepare.song.more(slides.length - SHOW) }}</p>
          </div>
        </div>

        <div class="try">
          <div class="try__text">
            <h3>{{ h.prepare.bible.title }}</h3>
            <p>{{ h.prepare.bible.text }}</p>
          </div>
          <div class="try__in">
            <label for="kh-verse">{{ h.prepare.bible.input }}</label>
            <input id="kh-verse" v-model="query" type="search" maxlength="80" autocomplete="off" spellcheck="false" />
            <ul class="found">
              <li v-for="[text, reference] in found" :key="reference">
                <button type="button" :aria-pressed="verse?.[1] === reference" @click="chosen = reference">
                  <b>{{ reference }}</b>
                  <span><template v-for="(p, i) in pieces(text)" :key="i"><mark v-if="i % 2 && matches(p)">{{ p }}</mark><template v-else>{{ p }}</template></template></span>
                </button>
              </li>
            </ul>
            <p v-if="!found.length" class="none">{{ h.prepare.bible.none }}</p>
            <small v-else>{{ h.prepare.bible.hint }}</small>
          </div>
          <div class="try__out" aria-live="polite">
            <div v-if="verse" class="card card--big"><HomeSlide :text="verse[0]" :note="verse[1]" scene="light" /></div>
          </div>
        </div>

        <div class="try">
          <div class="try__text">
            <h3>{{ h.prepare.sermon.title }}</h3>
            <p>{{ h.prepare.sermon.text }}</p>
          </div>
          <div class="try__in">
            <span class="try__label">{{ h.prepare.sermon.input }}</span>
            <div class="paper">
              <strong>{{ h.prepare.sermon.lines[0] }}</strong>
              <span>{{ h.prepare.sermon.lines[1] }}</span>
              <span class="paper__ref">{{ h.prepare.sermon.lines[2] }}</span>
            </div>
            <small>{{ h.prepare.sermon.hint }}</small>
          </div>
          <div class="try__out">
            <div class="deck">
              <div class="card"><HomeSlide :text="h.prepare.sermon.lines[0]" :note="h.prepare.sermon.lines[1]" scene="word" title /></div>
              <div class="card"><HomeSlide :text="sermonVerse[0]" :note="sermonVerse[1]" scene="word" /></div>
            </div>
          </div>
        </div>

        <p class="aside">{{ h.prepare.pptx }}</p>
      </div>
    </section>

    <section data-part class="part part--plum">
      <div class="wrap">
        <h2>{{ h.flow.title }}</h2>
        <p class="lead">{{ h.flow.text }}</p>
        <div class="flow">
          <div class="flow__row flow__row--head" aria-hidden="true">
            <span v-for="c in columns" :key="c">{{ h.flow.columns[c] }}</span>
          </div>
          <button
            v-for="(s, i) in steps"
            :key="s.id"
            type="button"
            class="flow__row"
            :class="{ 'is-on': i === at }"
            :aria-pressed="i === at"
            @click="replay(i)"
          >
            <span v-for="c in columns" :key="c" class="flow__cell">
              <span class="card"><HomeSlide v-bind="shown(s, c)" /></span>
              <em><span class="kh-hide">{{ h.flow.columns[c] }}: </span>{{ flowName(s, c) }}</em>
            </span>
          </button>
        </div>
        <a class="go" :href="link('/guide/outputs#luong-man-hinh')">{{ h.flow.link }}</a>
      </div>
    </section>

    <section data-part class="part part--apricot">
      <div class="wrap phone">
        <div>
          <h2>{{ h.phone.title }}</h2>
          <p class="lead">{{ h.phone.text }}</p>
          <div class="roles">
            <button v-for="(r, id) in h.phone.roles" :key="id" type="button" :aria-pressed="role === id" @click="role = id">
              <b>{{ r.name }}</b>
              <span>{{ r.text }}</span>
            </button>
          </div>
        </div>
        <div class="device" aria-live="polite">
          <div class="device__glass">
            <b>{{ h.phone.roles[role].name }}</b>
            <div class="card"><HomeSlide v-bind="roleShows" /></div>
            <div v-if="role === 'interpreter'" class="device__watch">{{ h.phone.watch }}</div>
            <div v-else class="device__keys">
              <template v-if="role === 'band'"><i>{{ h.phone.first }}</i><i>{{ h.phone.last }}</i></template>
              <i class="big">{{ h.hall.prev }}</i><i class="big main">{{ h.hall.next }}</i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section data-part class="part part--white">
      <div class="wrap">
        <h2>{{ h.app.title }}</h2>
        <p class="lead">{{ h.app.text }}</p>
        <figure class="shot">
          <img :src="shot('02-dieu-khien')" width="1600" height="900" loading="lazy" :alt="h.app.alt" />
          <figcaption>{{ h.app.caption(site.release.version) }}</figcaption>
        </figure>
        <a class="go" :href="link('/products/videos')">{{ h.app.videos(videos.videos.length) }}</a>
      </div>
    </section>

    <section data-part class="part part--white part--more">
      <div class="wrap">
        <h2>{{ h.more.title }}</h2>
        <div class="more">
          <a v-for="x in h.more.items" :key="x.image" :href="link(x.link)">
            <img :src="shot(x.image)" width="1600" height="900" loading="lazy" alt="" />
            <b>{{ x.title }}</b>
            <span>{{ x.text }}</span>
          </a>
        </div>
      </div>
    </section>

    <section data-part class="part part--violet">
      <div class="wrap faq">
        <h2>{{ h.faq.title }}</h2>
        <div>
          <details v-for="(x, id) in h.faq.items" :key="id" :open="String(id) === 'free'">
            <summary>{{ x.q }}</summary>
            <p>{{ x.a }}</p>
          </details>
          <a class="go" :href="link('/faq')">{{ h.faq.more }}</a>
        </div>
      </div>
    </section>

    <section data-part class="part part--coral">
      <div class="wrap">
        <h2>{{ h.get.title }}</h2>
        <p class="lead only-pc">{{ h.get.text(site.release.platform) }}</p>
        <p class="lead only-phone">{{ h.get.phone }}</p>
        <div class="actions">
          <button type="button" class="btn btn--main only-phone" @click="copyLink">{{ copied ? h.get.copied : h.get.copy }}</button>
          <a class="btn btn--main only-pc" :href="link('/download')">{{ h.get.download(site.release.version) }}</a>
          <a class="btn" :href="link(site.links.docs)">{{ h.get.guide }}</a>
        </div>
        <p v-if="address" class="address">{{ address }}</p>
      </div>
    </section>

    <div ref="barEl" class="bar" :class="{ 'is-slim': slim }">
      <div class="bar__in">
        <p class="bar__say" aria-live="polite">{{ caption }}</p>
        <div class="bar__band">
          <div class="screen screen--band">
            <div v-for="(s, i) in steps" :key="s.id" class="screen__slide" :class="{ 'is-on': i === at }" :aria-hidden="i !== at">
              <HomeSlide v-bind="shown(s, 'band')" />
            </div>
          </div>
          <span>{{ h.hall.band }}</span>
        </div>
        <div class="bar__keys">
          <button type="button" @click="prev">{{ h.hall.prev }}</button>
          <button type="button" class="next" :class="{ 'is-calling': at === 0 && !slim }" @click="next">{{ slim && atEnd ? h.hall.again : h.hall.next }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style src="./home/home.css"></style>
