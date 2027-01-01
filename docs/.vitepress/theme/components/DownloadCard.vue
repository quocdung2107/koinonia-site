<script setup lang="ts">
import { computed } from 'vue'
import { site } from '../../site'
import { useI18n } from '../../i18n/useI18n'

const { t, lang } = useI18n()
const released = computed(() =>
  new Intl.DateTimeFormat(lang.value, { ...t.value.dateFormat, timeZone: 'UTC' }).format(new Date(site.release.date))
)

const groups = ['Windows', 'macOS', 'Linux'].map((os) => ({
  os,
  files: site.release.files.filter((f) => f.os === os)
}))
</script>

<template>
  <section class="dl">
    <div class="dl__head">
      <span class="dl__version">Koinonia Bible {{ site.release.version }}</span>
      <span class="dl__date">{{ t.download.released(released) }}</span>
    </div>

    <div class="dl__grid">
      <div v-for="g in groups" :key="g.os" class="dl__card">
        <h3>{{ g.os }}</h3>
        <ul v-if="g.files.length">
          <li v-for="f in g.files" :key="f.file">
            <span class="dl__kind">{{ t.download.kinds[f.kind] }}</span>
            <code>{{ f.file }}</code>
          </li>
        </ul>
        <template v-if="!g.files.length">
          <p class="dl__soon">{{ t.download.soon(site.release.version) }}</p>
          <a class="dl__btn dl__btn--ghost" :href="site.links.macFallback.url" target="_blank" rel="noopener">
            {{ t.download.older(site.links.macFallback.version) }}
          </a>
        </template>
        <a
          v-if="g.os === 'Windows' && site.links.msStore"
          class="dl__btn dl__btn--ghost"
          :href="site.links.msStore"
          target="_blank"
          rel="noopener"
        >Microsoft Store</a>
      </div>
    </div>

    <a class="dl__btn" :href="site.links.download" target="_blank" rel="noopener">
      {{ t.download.latest }}
    </a>
  </section>
</template>

<style scoped>
.dl {
  margin: 24px 0 32px;
}

.dl__head {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: baseline;
  margin-bottom: 16px;
}

.dl__version {
  font-size: 1.15rem;
  font-weight: 700;
}

.dl__date {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}

.dl__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}

.dl__card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px 18px;
  background: var(--vp-c-bg-soft);
}

.dl__soon {
  margin: 0 0 12px;
  font-size: 0.9rem;
  line-height: 1.6;
}

.dl__card h3 {
  margin: 0 0 10px;
  font-size: 1rem;
}

.dl__card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.dl__card li {
  margin: 0 0 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dl__kind {
  font-size: 0.88rem;
}

.dl__card code {
  font-size: 0.72rem;
  word-break: break-all;
}

.dl__btn {
  display: inline-block;
  padding: 11px 22px;
  border-radius: 10px;
  background: var(--vp-c-brand-1);
  color: #fff !important;
  font-weight: 600;
  text-decoration: none !important;
}

.dl__btn--ghost {
  margin-top: 4px;
  background: transparent;
  color: var(--vp-c-brand-1) !important;
  border: 1px solid var(--vp-c-brand-1);
  padding: 7px 14px;
  font-size: 0.88rem;
}
</style>
