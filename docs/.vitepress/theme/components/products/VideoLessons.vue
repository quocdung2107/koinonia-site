<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { lessons } from '../../../data/products'

// Trình phát YouTube chỉ được tải sau khi người xem bấm.
const playing = ref(-1)
const anyVideo = lessons.some((l) => l.youtube)
</script>

<template>
  <p v-if="!anyVideo" class="wait">Video sẽ lần lượt có ở đây. Trong lúc chờ, bài nào cũng đã có hướng dẫn bằng chữ.</p>

  <ol class="lessons">
    <li v-for="(l, i) in lessons" :key="l.guide">
      <span class="n" aria-hidden="true">{{ i + 1 }}</span>
      <div class="what">
        <h2>{{ l.title }}</h2>
        <p>{{ l.text }}</p>
        <iframe
          v-if="playing === i"
          :src="`https://www.youtube-nocookie.com/embed/${l.youtube}?autoplay=1`"
          :title="l.title"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowfullscreen
        />
      </div>
      <div class="go">
        <button v-if="l.youtube && playing !== i" type="button" class="kp-btn kp-btn--main" @click="playing = i">Xem video</button>
        <a class="kp-btn" :href="withBase(l.guide)">Đọc bài</a>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.wait {
  margin-bottom: 26px;
  color: var(--c-tv);
}

.lessons {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lessons li {
  display: grid;
  grid-template-columns: 92px 1fr auto;
  gap: 24px;
  align-items: center;
  padding: 26px 0;
  border-top: 1px solid var(--line-2);
}

.n {
  font-size: 3.6rem;
  font-weight: 700;
  line-height: 1;
  color: var(--c-create);
}

.what h2 {
  font-size: clamp(1.25rem, 2.4vw, 1.65rem);
}

.what p {
  margin-top: 4px;
}

.what iframe {
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-top: 18px;
  border: 0;
}

.go {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 700px) {
  .lessons li {
    grid-template-columns: 46px 1fr;
    gap: 12px;
    align-items: start;
  }

  .n {
    font-size: 2.1rem;
  }

  .go {
    grid-column: 2;
  }
}
</style>
