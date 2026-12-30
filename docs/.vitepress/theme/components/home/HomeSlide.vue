<script setup lang="ts">
import { computed } from 'vue'
import type { Scene } from '../../../data/home'
import { backgrounds } from './scenes'

const props = defineProps<{
  text: string
  note?: string
  scene: Scene
  /** Chữ chào lớn, nặng hơn chữ slide thường. */
  title?: boolean
  lang?: string
  /** Thẻ của dòng chữ chính; slide đầu của màn chính là h1 của trang. */
  tag?: string
}>()

/**
 * Cỡ chữ (theo phần trăm bề rộng slide) lớn nhất mà chữ vẫn nằm trong khung 16:9.
 * Ước theo số chữ mỗi dòng, chữ Hàn và chữ Hoa rộng gấp đôi.
 */
const size = computed(() => {
  if (props.title) return props.text.length > 48 ? 7.4 : 8.6
  const wide = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(props.text)
  const room = props.note ? 36 : 44
  for (let size = 7.2; size > 2.6; size -= 0.2) {
    const perLine = 80 / (size * (wide ? 0.95 : 0.54))
    const rows = props.text.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / perLine)), 0)
    if (rows * size * 1.28 <= room) return size
  }
  return 2.6
})
</script>

<template>
  <span class="hs" :class="{ 'hs--title': title }" :lang="lang" :style="{ backgroundImage: backgrounds[scene] }">
    <component :is="tag ?? 'span'" class="hs__text" :style="{ fontSize: size + 'cqw' }"><span v-for="(line, i) in text.split('\n')" :key="i">{{ line }}</span></component>
    <span v-if="note" class="hs__note">{{ note }}</span>
  </span>
</template>

<style scoped>
.hs {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4cqw 6cqw;
  color: #fff;
  text-align: center;
  background-size: cover;
  background-position: center;
}

.hs__text {
  display: block;
  margin: 0;
  border: 0;
  padding: 0;
  font-family: 'Be Vietnam Pro', system-ui, sans-serif;
  font-weight: 700;
  line-height: 1.28;
  letter-spacing: 0;
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* Mỗi dòng một khối, để dòng dài tự chia đều thay vì rớt lại một chữ. */
.hs__text > span {
  display: block;
  text-wrap: balance;
}

.hs--title .hs__text {
  font-family: 'Archivo', 'Be Vietnam Pro', system-ui, sans-serif;
  font-stretch: 112%;
  font-weight: 800;
  line-height: 1.14;
}

.hs__note {
  display: block;
  margin-top: 2.6cqw;
  font-size: max(4cqw, 7px);
  font-weight: 600;
  line-height: 1.2;
}
</style>
