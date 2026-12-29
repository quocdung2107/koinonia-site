<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

/**
 * Minh hoạ kịch bản chạy theo Nhóm bằng Thi Thiên 136:2-4 (bản 1925): bốn
 * slide, sáu bước, slide điệp khúc được gọi lại ba lần.
 */
const HOLD_MS = 2600

const slides = {
  c2: { label: 'Câu 2', text: 'Hãy cảm tạ Đức Chúa Trời của các thần,' },
  c3: { label: 'Câu 3', text: 'Hãy cảm tạ Chúa của muôn chúa;' },
  c4: { label: 'Câu 4', text: 'Chỉ một mình Ngài làm nên các phép lạ lớn lao,' },
  dk: { label: 'Điệp khúc', text: 'Vì sự nhân từ Ngài còn đến đời đời.' }
}
const steps: (keyof typeof slides)[] = ['c2', 'dk', 'c3', 'dk', 'c4', 'dk']

const current = ref(0)
const running = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const slide = computed(() => slides[steps[current.value]])

function stop() {
  clearInterval(timer)
  running.value = false
}

function run() {
  stop()
  if (current.value === steps.length - 1) current.value = 0
  running.value = true
  timer = setInterval(() => {
    current.value++
    if (current.value >= steps.length - 1) stop()
  }, HOLD_MS)
}

function jump(i: number) {
  stop()
  current.value = i
}

onBeforeUnmount(stop)
</script>

<template>
  <figure class="demo">
    <div class="demo__screen">
      <p>{{ slide.text }}</p>
      <span>Thi Thiên 136:2-4 · Kinh Thánh Tiếng Việt 1925</span>
    </div>

    <div class="demo__bar">
      <button type="button" class="demo__run" @click="running ? stop() : run()">
        {{ running ? 'Tạm dừng' : 'Chạy' }}
      </button>
      <ol>
        <li v-for="(key, i) in steps" :key="i">
          <button
            type="button"
            :class="{ 'is-current': i === current, 'is-refrain': key === 'dk' }"
            :aria-current="i === current ? 'step' : undefined"
            @click="jump(i)"
          >{{ slides[key].label }}</button>
        </li>
      </ol>
    </div>

    <figcaption>Minh hoạ: bốn slide, sáu bước. Slide điệp khúc soạn một lần, kịch bản gọi lại ba lần.</figcaption>
  </figure>
</template>

<style scoped>
.demo {
  margin: 20px 0;
}

.demo__screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  aspect-ratio: 16 / 7;
  padding: 24px;
  border-radius: 12px 12px 0 0;
  background: #0f1624;
  color: #f7f4ec;
  text-align: center;
}

.demo__screen p {
  margin: 0;
  font-size: clamp(1.25rem, 4.2vw, 2.1rem);
  font-weight: 700;
  line-height: 1.35;
  text-wrap: balance;
}

.demo__screen span {
  font-size: 0.8rem;
  color: #a9b3c4;
}

.demo__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  padding: 12px 14px;
  border: 1px solid var(--vp-c-divider);
  border-top: 0;
  border-radius: 0 0 12px 12px;
  background: var(--vp-c-bg-soft);
}

.demo__run {
  min-width: 104px;
  padding: 8px 16px;
  border-radius: 10px;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-weight: 600;
}

.demo__bar ol {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.demo__bar li {
  margin: 0;
}

.demo__bar li button {
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 0.86rem;
}

.demo__bar li .is-refrain {
  border-style: dashed;
  border-color: var(--vp-c-text-3);
}

.demo__bar li .is-current {
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.demo figcaption {
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
</style>
