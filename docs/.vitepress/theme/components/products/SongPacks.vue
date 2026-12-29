<script setup lang="ts">
import { withBase } from 'vitepress'
import { songs } from '../../../data/products'
import { useI18n } from '../../../i18n/useI18n'

const { t, link } = useI18n()
</script>

<template>
  <div class="songs">
    <article v-for="s in songs" :key="s.id">
      <img :src="withBase(s.cover)" width="1280" height="720" :alt="t.songs.coverAlt(t.songs.items[s.id].title)" />
      <div class="songs__row">
        <div>
          <h2>{{ t.songs.items[s.id].title }}</h2>
          <p>{{ t.songs.items[s.id].learn }}</p>
        </div>
        <a v-if="s.file" class="kp-btn kp-btn--main" :href="s.file.url">{{ t.products.download(s.file.size) }}</a>
        <span v-else class="kp-soon">{{ t.products.soon }}</span>
      </div>
    </article>
  </div>

  <section class="how">
    <h2>{{ t.songs.howTitle }}</h2>
    <ol>
      <li v-for="s in t.songs.howStepsHtml" :key="s" v-html="s" />
    </ol>
    <p v-html="t.songs.howNoteHtml(link)" />
  </section>
</template>

<style scoped>
.songs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px 28px;
}

.songs img {
  display: block;
  width: 100%;
  height: auto;
}

.songs__row {
  display: flex;
  gap: 20px;
  justify-content: space-between;
  align-items: flex-start;
  padding-top: 16px;
}

.songs h2 {
  font-size: 1.3rem;
}

.songs p {
  margin-top: 4px;
}

@media (max-width: 760px) {
  .songs {
    grid-template-columns: 1fr;
    gap: 34px;
  }
}
</style>
