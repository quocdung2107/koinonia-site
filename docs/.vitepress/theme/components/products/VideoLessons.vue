<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { withBase } from 'vitepress'
import { lessons, videoAppVersion, videoReleaseUrl, type Lesson, type VideoFile } from '../../../data/products'
import { fallbackChain, languages } from '../../../i18n/index'
import { useI18n } from '../../../i18n/useI18n'
import { site } from '../../../site'

const { t, link, lang, locale } = useI18n()

// Video chỉ được tải sau khi người xem bấm.
const playing = ref('')
const list = ref<HTMLElement>()

/** Bản của ngôn ngữ đang xem, chưa có thì lấy theo ngôn ngữ dự phòng. */
function pick(l: Lesson): { file: VideoFile; lang: string; label: string } {
  const key = fallbackChain(locale.value).find((k) => l.files[k === 'root' ? 'vi' : k]) ?? 'root'
  return { file: l.files[key === 'root' ? 'vi' : key], lang: languages[key].lang, label: languages[key].label }
}

const rows = computed(() =>
  lessons.map((l) => {
    const v = pick(l)
    const base = withBase(`/videos/${v.file.file.replace(/\.mp4$/, '')}`)
    return {
      ...l,
      ...v,
      title: t.value.lessons.items[l.id].title,
      text: t.value.lessons.items[l.id].text,
      src: `${base}.mp4`,
      poster: `${base}.webp`,
      captions: `${base}.vtt`,
      time: `${Math.floor(v.file.seconds / 60)}:${String(v.file.seconds % 60).padStart(2, '0')}`,
      size: `${new Intl.NumberFormat(lang.value, { maximumFractionDigits: 0 }).format(v.file.bytes / 1e6)} MB`
    }
  })
)

async function play(id: string) {
  playing.value = id
  await nextTick()
  list.value?.querySelector('video')?.focus()
}
</script>

<template>
  <p v-if="videoAppVersion !== site.release.version" class="note">
    {{ t.lessons.versionNote(videoAppVersion, site.release.version) }}
  </p>

  <ol ref="list" class="lessons">
    <li v-for="(l, i) in rows" :key="l.id" :class="{ open: playing === l.id }">
      <video
        v-if="playing === l.id"
        :key="l.src"
        :src="l.src"
        :poster="l.poster"
        :aria-label="l.title"
        controls
        autoplay
        playsinline
      >
        <track kind="captions" :src="l.captions" :srclang="l.lang.slice(0, 2)" :label="`${t.lessons.captions} · ${l.label}`" />
      </video>
      <button v-else type="button" class="thumb" :aria-label="t.lessons.watch(l.title)" @click="play(l.id)">
        <img :src="l.poster" alt="" width="720" height="405" :loading="i > 2 ? 'lazy' : undefined" />
        <span class="icon" aria-hidden="true"></span>
        <span class="time">{{ l.time }}</span>
      </button>

      <div class="what">
        <h2><span class="n">{{ i + 1 }}.</span> {{ l.title }}</h2>
        <p>{{ l.text }}</p>
        <p class="links">
          <a :href="link(l.guide)">{{ t.lessons.read }}</a>
          <a :href="`${videoReleaseUrl}/${l.file.file}`">{{ t.lessons.download(l.size) }}</a>
        </p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.note {
  max-width: 70ch;
  margin-bottom: 30px !important;
  padding-left: 16px;
  border-left: 3px solid var(--c-tv);
}

.lessons {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lessons li {
  display: grid;
  grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
  gap: clamp(18px, 3vw, 40px);
  align-items: center;
  padding: 28px 0;
  border-top: 1px solid var(--line-2);
}

.lessons li.open {
  grid-template-columns: minmax(0, 1fr);
}

video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000;
}

.thumb {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--line-2);
  cursor: pointer;
}

.thumb:hover {
  border-color: var(--text-1);
}

.thumb img {
  display: block;
  width: 100%;
  height: auto;
}

.icon {
  position: absolute;
  inset: 0;
  width: 58px;
  height: 58px;
  margin: auto;
  border-radius: 50%;
  background: var(--text-1);
}

.icon::before {
  content: '';
  position: absolute;
  inset: 0 0 0 5px;
  width: 0;
  height: 0;
  margin: auto;
  border: solid transparent;
  border-width: 11px 0 11px 18px;
  border-left-color: #100b08;
}

.thumb:hover .icon {
  background: var(--c-create);
}

.thumb:hover .icon::before {
  border-left-color: #fff;
}

.time {
  position: absolute;
  right: 8px;
  bottom: 8px;
  padding: 1px 8px;
  background: #0c0c0d;
  color: var(--text-1);
  font-size: 0.875rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.what h2 {
  font-size: clamp(1.25rem, 2.4vw, 1.65rem);
}

.n {
  color: var(--c-create);
}

.what p {
  margin-top: 6px;
}

.what .links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 24px;
  margin-top: 14px;
}

@media (max-width: 700px) {
  .lessons li {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
