<script setup lang="ts">
import { computed, ref } from 'vue'
import { biblePacks, packBaseUrl, type BiblePack, type PackFile } from '../../data/products'

const MAX = 3
const picked = ref<string[]>(['VIET1925', 'BSB2023', 'RV1909'])
const shown = computed(() =>
  picked.value.map((id) => biblePacks.find((p) => p.id === id)).filter((p): p is BiblePack => !!p)
)

// Chọn bản thứ tư thì bản chọn sớm nhất nhường chỗ.
function toggle(id: string) {
  picked.value = picked.value.includes(id)
    ? picked.value.filter((x) => x !== id)
    : [...picked.value, id].slice(-MAX)
}

const title = (p: BiblePack) => (p.year ? `${p.name} ${p.year}` : p.name)
const href = (f: PackFile) => `${packBaseUrl}/${f.file}`
const size = (f: PackFile) => `${(f.bytes / 1e6).toFixed(1).replace('.', ',')} MB`
const isOpenLicense = (p: BiblePack) => p.license.startsWith('CC')
</script>

<template>
  <div class="packs">
    <figure class="packs__preview">
      <div class="packs__screen">
        <p v-if="!shown.length" class="packs__empty">Chọn một bản dịch bên dưới để xem thử.</p>
        <div v-for="p in shown" :key="p.id" class="packs__line">
          <p :lang="p.lang" :dir="p.lang === 'fa' ? 'rtl' : 'ltr'">{{ p.sample }}</p>
          <span>{{ title(p) }}<template v-if="isOpenLicense(p)"> · {{ p.copyright }}, {{ p.license }}</template></span>
        </div>
      </div>
      <figcaption>Giăng 3:16, minh hoạ một màn chiếu nhiều ngôn ngữ. Bấm <strong>Xem thử</strong> để đổi, tối đa ba bản.</figcaption>
    </figure>

    <div class="packs__grid">
      <article v-for="p in biblePacks" :key="p.id" class="packs__card">
        <span class="packs__lang">{{ p.language }}</span>
        <h3 :lang="p.lang">{{ title(p) }}</h3>
        <p class="packs__meta">
          {{ p.scope === 'full' ? 'Đủ 66 sách' : 'Chỉ Tân Ước' }} ·
          <a v-if="isOpenLicense(p)" href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" target="_blank" rel="noopener">{{ p.license }}</a>
          <template v-else>{{ p.license }}</template>
        </p>
        <p v-if="isOpenLicense(p)" class="packs__meta">{{ p.copyright }}</p>
        <p v-if="p.note" class="packs__meta">{{ p.note }}</p>

        <div class="packs__foot">
          <span v-if="!p.download" class="packs__have">Có sẵn trong ứng dụng</span>
          <a v-else-if="packBaseUrl" class="packs__btn" :href="href(p.download)">Tải gói · {{ size(p.download) }}</a>
          <span v-else class="packs__soon">Sắp có</span>
          <button type="button" class="packs__try" :aria-pressed="picked.includes(p.id)" @click="toggle(p.id)">
            {{ picked.includes(p.id) ? 'Đang xem ✓' : 'Xem thử' }}
          </button>
        </div>
        <a v-if="p.printDownload && packBaseUrl" class="packs__print" :href="href(p.printDownload)">
          Bản số câu như sách in · {{ size(p.printDownload) }}
        </a>
      </article>
    </div>
  </div>
</template>

<style scoped>
.packs__preview {
  margin: 20px 0 24px;
}

.packs__screen {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(16px, 3vw, 26px);
  min-height: 300px;
  padding: clamp(22px, 5vw, 44px);
  border-radius: 12px;
  background: #0f1624;
  color: #f7f4ec;
  text-align: center;
}

.packs__line p {
  margin: 0 0 4px;
  font-size: clamp(1.02rem, 2.5vw, 1.35rem);
  font-weight: 600;
  line-height: 1.5;
  text-wrap: balance;
}

.packs__line span {
  font-size: 0.78rem;
  color: #a9b3c4;
}

.packs__empty {
  margin: 0;
  color: #a9b3c4;
}

.packs__preview figcaption {
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.packs__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
  gap: 12px;
}

.packs__card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px 18px;
  background: var(--vp-c-bg-soft);
}

.packs__lang {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.packs__card h3 {
  margin: 2px 0 6px;
  font-size: 1.02rem;
  line-height: 1.4;
}

.packs__meta {
  margin: 0 0 4px;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.packs__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding-top: 12px;
  font-size: 0.86rem;
}

.packs__btn {
  padding: 7px 14px;
  border-radius: 10px;
  background: var(--vp-c-brand-1);
  color: #fff !important;
  font-weight: 600;
  text-decoration: none !important;
}

.packs__soon {
  padding: 2px 10px;
  border: 1px dashed var(--vp-c-text-3);
  border-radius: 999px;
  color: var(--vp-c-text-2);
}

.packs__have {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.packs__try {
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
}

.packs__try[aria-pressed='true'] {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.packs__print {
  margin-top: 10px;
  font-size: 0.82rem;
}
</style>
