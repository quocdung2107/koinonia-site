<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { biblePacks, languages, packBaseUrl, type BiblePack, type PackFile } from '../../../data/products'

const picked = ref('')
const groups = computed(() =>
  languages
    .filter((l) => !picked.value || l.lang === picked.value)
    .map((l) => ({ ...l, packs: biblePacks.filter((p) => p.lang === l.lang) }))
)

const href = (f: PackFile) => `${packBaseUrl}/${f.file}`
const size = (f: PackFile) => `${(f.bytes / 1e6).toFixed(1).replace('.', ',')} MB`
const isOpenLicense = (p: BiblePack) => p.license.startsWith('CC')
</script>

<template>
  <div class="pick" role="group" aria-label="Lọc theo ngôn ngữ">
    <button type="button" :aria-pressed="!picked" @click="picked = ''">Tất cả</button>
    <button
      v-for="l in languages"
      :key="l.lang"
      type="button"
      :lang="l.lang"
      :aria-pressed="picked === l.lang"
      @click="picked = l.lang"
    >{{ l.name }}</button>
  </div>

  <p v-if="!packBaseUrl" class="wait">Các gói đang được kiểm tra lần cuối và sẽ mở tải ngay tại đây.</p>

  <section v-for="g in groups" :key="g.lang" class="lang">
    <h2 :lang="g.lang">{{ g.name }}</h2>
    <div>
      <article v-for="p in g.packs" :key="p.id">
        <p class="verse" :lang="p.lang" :dir="p.lang === 'fa' ? 'rtl' : 'ltr'">{{ p.sample }}</p>
        <div class="info">
          <div>
            <h3 :lang="p.lang">{{ p.name }} {{ p.year }}</h3>
            <p>
              {{ p.scope === 'full' ? 'Đủ 66 sách' : 'Chỉ Tân Ước' }}.
              <template v-if="isOpenLicense(p)">
                {{ p.copyright }}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" target="_blank" rel="noopener">{{ p.license }}</a>
              </template>
              <template v-else>{{ p.license }}.</template>
              {{ p.note }}
            </p>
          </div>
          <div class="get">
            <span v-if="!p.download" class="have">Có sẵn trong ứng dụng</span>
            <template v-else-if="packBaseUrl">
              <a class="kp-btn" :href="href(p.download)">Tải về · {{ size(p.download) }}</a>
              <a v-if="p.printDownload" class="alt" :href="href(p.printDownload)">Số câu như sách in</a>
            </template>
            <span v-else class="kp-soon">Sắp có</span>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section class="how">
    <h2>Nạp vào Koinonia</h2>
    <ol>
      <li>Giải nén gói vừa tải. Bên trong có file <code>.xml</code> và file <code>.books.json</code>.</li>
      <li>Vào <b>Cài đặt → Kinh Thánh</b>, bấm <b>Nạp bản dịch…</b> và chọn file <code>.xml</code>.</li>
      <li>Ở phần tên sách, chọn <b>Dùng file JSON</b> và chọn file <code>.books.json</code>, rồi bấm nạp.</li>
    </ol>
    <p>
      Các gói đã đối chiếu với kho văn bản công khai, chưa so từng câu với sách in. Hãy đọc thử vài đoạn quen thuộc
      trước khi chiếu. Trang này chỉ có bản thuộc phạm vi công cộng hoặc giấy phép mở; bản khác thì Hội Thánh có quyền
      dùng tự nạp theo <a :href="withBase('/guide/bible-data')">cùng cách</a>.
    </p>
  </section>
</template>

<style scoped>
.pick {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 28px;
  padding-bottom: 30px;
}

.pick button {
  min-height: 48px;
  border-bottom: 3px solid transparent;
  color: var(--text-2);
  font-size: clamp(1.35rem, 2.7vw, 2rem);
  font-weight: 700;
  line-height: 1.4;
  cursor: pointer;
}

.pick button:hover {
  color: var(--text-1);
}

.pick button[aria-pressed='true'] {
  border-color: var(--c-create);
  color: var(--text-1);
}

.wait {
  margin-bottom: 26px;
  color: var(--c-tv);
}

.lang {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 28px;
  border-top: 1px solid var(--line-2);
}

.lang > h2 {
  padding-top: 26px;
  font-size: 1.15rem;
  color: var(--c-tv);
}

.lang article {
  padding: 24px 0 26px;
}

.lang article + article {
  border-top: 1px solid var(--line);
}

.verse {
  max-width: 34em;
  color: var(--text-1);
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  font-weight: 500;
  line-height: 1.5;
}

.info {
  display: flex;
  gap: 24px;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 16px;
}

.info h3 {
  font-size: 1rem;
}

.info p {
  margin-top: 2px;
  font-size: 0.9rem;
}

.get {
  flex: none;
  text-align: right;
}

.have {
  color: var(--text-1);
  font-weight: 600;
}

.alt {
  display: block;
  margin-top: 8px;
  font-size: 0.9rem;
}

@media (max-width: 760px) {
  .lang {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .lang > h2 {
    padding-top: 20px;
  }

  .lang article {
    padding: 12px 0 24px;
  }

  .info {
    flex-direction: column;
    gap: 14px;
    align-items: flex-start;
  }

  .get {
    text-align: left;
  }
}
</style>
