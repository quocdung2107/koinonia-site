<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { scripts, videos } from '../../data/products'

const props = defineProps<{ kind: 'scripts' | 'videos' }>()
const items = props.kind === 'scripts' ? scripts : videos

// Trình phát YouTube chỉ được tải sau khi người xem bấm.
const playing = ref<string | null>(null)
</script>

<template>
  <div class="shelf">
    <article v-for="item in items" :key="item.id" class="shelf__card">
      <template v-if="item.youtube">
        <iframe
          v-if="playing === item.id"
          class="shelf__video"
          :src="`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1`"
          :title="item.title"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowfullscreen
        />
        <button v-else type="button" class="shelf__video shelf__play" @click="playing = item.id">
          ▶ Xem video
        </button>
      </template>

      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>

      <div class="shelf__foot">
        <a v-if="item.file" class="shelf__btn" :href="item.file.url">Tải gói · {{ item.file.size }}</a>
        <span v-else-if="!item.youtube" class="shelf__soon">
          {{ kind === 'videos' ? 'Video sắp có' : 'Gói sắp có' }}
        </span>
        <a :href="withBase(item.guide.link)">{{ item.guide.text }}</a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.shelf {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 12px;
  margin: 20px 0 8px;
}

.shelf__card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px 18px;
  background: var(--vp-c-bg-soft);
}

.shelf__card h3 {
  margin: 0 0 6px;
  font-size: 1rem;
  line-height: 1.4;
}

.shelf__card p {
  margin: 0 0 14px;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.shelf__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-top: auto;
  font-size: 0.88rem;
}

.shelf__soon {
  padding: 2px 10px;
  border: 1px dashed var(--vp-c-text-3);
  border-radius: 999px;
  color: var(--vp-c-text-2);
}

.shelf__btn {
  padding: 7px 14px;
  border-radius: 10px;
  background: var(--vp-c-brand-1);
  color: #fff !important;
  font-weight: 600;
  text-decoration: none !important;
}

.shelf__video {
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-bottom: 14px;
  border: 0;
  border-radius: 8px;
  background: #0c0c0d;
}

.shelf__play {
  color: #f4f1ea;
  font-weight: 600;
  cursor: pointer;
}
</style>
