<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { site } from '../../../site'
import { useI18n } from '../../../i18n/useI18n'
import { chunks, getSong, hasChords, languageName, plainLyrics, sectionName, withoutChords, type Row, type Song } from './songs'

/** Một bài đang mở: lời theo đoạn, tối đa ba thứ tiếng cạnh nhau, bật tắt hợp âm, chép lời, tải tệp. */
const props = defineProps<{ row: Row }>()
const { t, link, lang } = useI18n()
const c = computed(() => t.value.community)

const MAX = 3
const song = ref<Song>()
const failed = ref(false)
const shown = ref<string[]>([])
const chords = ref(false)
const copied = ref(false)
const canChord = computed(() => !!song.value && hasChords(song.value))
const name = (code: string) => languageName(code, lang.value)

async function load() {
  const { id } = props.row
  song.value = undefined
  failed.value = copied.value = false
  try {
    const found = await getSong(id)
    if (id !== props.row.id) return
    shown.value = found.languages.slice(0, MAX)
    song.value = found
  } catch {
    if (id === props.row.id) failed.value = true
  }
}
watch(() => props.row.id, load, { immediate: true })

/** Luôn còn ít nhất một tiếng; chọn quá ba thì tiếng chọn sớm nhất nhường chỗ. */
function toggle(code: string) {
  const on = shown.value.includes(code)
  if (on && shown.value.length === 1) return
  const next = on ? shown.value.filter((l) => l !== code) : [...shown.value, code].slice(-MAX)
  shown.value = song.value!.languages.filter((l) => next.includes(l))
  copied.value = false
}

async function copy() {
  await navigator.clipboard.writeText(plainLyrics(song.value!, shown.value[0], c.value.sections)).then(
    () => (copied.value = true),
    () => {}
  )
}

/** Tệp bài hát của Koinonia: Thư viện Bài hát, Nhập tệp. Giữ hợp âm, bản dịch, thứ tự hát. */
function download() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(song.value!.data, null, 2)], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${props.row.title.replace(/[\\/:*?"<>|]+/g, '').trim() || c.value.fileName}.ksong.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<template>
  <article class="sheet" :aria-label="row.title">
    <header class="sheet__head">
      <h3 dir="auto">{{ row.title }}</h3>
      <p dir="auto">{{ [row.author, row.source].filter(Boolean).join(' · ') }}</p>
      <p v-if="row.church" class="sheet__church" dir="auto">{{ c.sharedBy([row.church.name, row.church.place].filter(Boolean).join(', ')) }}</p>
    </header>

    <p v-if="failed" class="sheet__state" role="alert">
      {{ c.songError }} <button type="button" class="link" @click="load">{{ c.retry }}</button>
    </p>
    <p v-else-if="!song" class="sheet__state">{{ c.loadingSong }}</p>
    <template v-else>
      <div class="sheet__tools">
        <button type="button" class="btn" :class="{ 'btn--main': !site.community.inRelease }" @click="copy">{{ copied ? c.copied : c.copy }}</button>
        <button type="button" class="btn" :class="{ 'btn--main': site.community.inRelease }" @click="download">{{ c.download }}</button>
      </div>
      <p v-if="!site.community.inRelease" class="sheet__hint">{{ c.fileNote(site.release.version) }} <a :href="link('/community-guide#nhap-bai')">{{ c.fileNoteLink }}</a></p>

      <div v-if="song.languages.length > 1 || canChord" class="sheet__view">
        <template v-if="song.languages.length > 1">
          <button v-for="l in song.languages" :key="l" type="button" :aria-pressed="shown.includes(l)" @click="toggle(l)">{{ name(l) }}</button>
        </template>
        <button v-if="canChord" type="button" class="sheet__chords" :aria-pressed="chords" @click="chords = !chords">{{ c.chords }}</button>
      </div>

      <div class="lyrics" :class="{ 'lyrics--chords': chords && canChord }" :style="{ '--cols': shown.length }">
        <section v-for="(s, i) in song.sections" :key="i">
          <h4 dir="auto">{{ sectionName(s, c.sections) }}</h4>
          <div class="lyrics__row">
            <div v-for="l in shown" :key="l" :lang="l" dir="auto" class="lyrics__text">
              <p v-for="(line, n) in s.lines[l] ?? []" :key="n" dir="auto">
                <template v-if="chords && canChord"><span v-for="(p, k) in chunks(line)" :key="k" class="ch" :class="{ 'ch--bare': p.chord && !p.text.trim() }"><i v-if="p.chord" aria-hidden="true">{{ p.chord }}</i>{{ p.text }}</span></template>
                <template v-else>{{ withoutChords(line) }}</template>
              </p>
            </div>
          </div>
        </section>
      </div>
      <p class="sheet__report"><a :href="link('/support')">{{ c.report }}</a></p>
    </template>
  </article>
</template>
