<script setup lang="ts">
import { computed } from 'vue'
import { steps } from '../../../data/products'
import { useI18n } from '../../../i18n/useI18n'

const { t, link } = useI18n()

/** Khung chung của ba trang con: thanh bốn bước, tiêu đề, nội dung, bước kế. */
const props = defineProps<{ step: number; title: string; lead: string }>()
const next = computed(() => steps[props.step])
</script>

<template>
  <div class="kp">
    <nav class="rail" :aria-label="t.products.railLabel">
      <ol>
        <li v-for="(s, i) in steps" :key="s.link" :class="{ done: i + 1 < step, now: i + 1 === step }">
          <a :href="link(s.link)" :aria-current="i + 1 === step ? 'step' : undefined">
            <b>{{ i + 1 }}</b><span>{{ t.products.steps[s.id].short }}</span>
          </a>
        </li>
      </ol>
    </nav>

    <header class="head">
      <h1>{{ title }}</h1>
      <p>{{ lead }}</p>
    </header>

    <main class="body"><slot /></main>

    <a v-if="next" class="next" :href="link(next.link)">
      <span>{{ t.products.stepNumber(step + 1) }}</span>
      <strong>{{ t.products.steps[next.id].title }}</strong>
    </a>
    <a v-else class="next" :href="link('/guide/service-checklist')">
      <span>{{ t.products.lastStepLabel }}</span>
      <strong>{{ t.products.lastStepTitle }}</strong>
    </a>
  </div>
</template>

<style scoped>
.rail,
.head,
.body {
  max-width: 1240px;
  margin: 0 auto;
  padding-left: var(--pad);
  padding-right: var(--pad);
}

.rail {
  padding-top: 28px;
}

.rail ol {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.rail a {
  display: flex;
  gap: 10px;
  align-items: baseline;
  padding: 12px 0;
  border-top: 3px solid var(--line-2);
  color: var(--text-2);
  font-size: 0.94rem;
  text-decoration: none;
}

.rail a:hover {
  color: var(--text-1);
}

.rail .done a {
  border-color: var(--c-tv);
}

.rail .now a {
  border-color: var(--c-create);
  color: var(--text-1);
  font-weight: 600;
}

.head {
  padding-top: clamp(40px, 7vw, 84px);
  padding-bottom: clamp(30px, 4vw, 52px);
}

.head h1 {
  max-width: 17ch;
}

.head p {
  max-width: 58ch;
  margin-top: 18px;
  font-size: 1.12rem;
}

.body {
  padding-bottom: 84px;
}

.next {
  display: block;
  padding: 40px max(var(--pad), calc((100% - 1240px) / 2 + var(--pad)));
  background: var(--c-create);
  color: #fff;
  text-decoration: none;
}

.next:hover {
  background: #a95327;
}

.next span {
  display: block;
  font-weight: 500;
}

.next strong {
  display: block;
  margin-top: 4px;
  font-size: clamp(1.5rem, 3.4vw, 2.4rem);
  line-height: 1.2;
}

.next strong::after {
  content: ' →';
}

/* Từ 960px thanh trên cùng nằm đè lên trang, chừa chỗ cho nó. */
@media (min-width: 960px) {
  .rail {
    padding-top: calc(var(--vp-nav-height) + 28px);
  }
}

@media (max-width: 700px) {
  .rail a {
    justify-content: center;
  }

  .rail li:not(.now) span {
    display: none;
  }

  .rail ol {
    display: flex;
  }

  .rail li {
    flex: none;
    width: 48px;
  }

  .rail span {
    white-space: nowrap;
  }

  .rail .now {
    flex: 1;
  }
}
</style>
