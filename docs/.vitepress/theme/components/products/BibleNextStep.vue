<script setup lang="ts">
import { withBase } from 'vitepress'
import { biblePacks, languages, packBaseUrl } from '../../../data/products'

const added = biblePacks.filter((p) => p.download).length
</script>

<template>
  <a class="step" :href="withBase('/products/bibles')">
    <span class="step__names">
      <span v-for="l in languages" :key="l.lang" :lang="l.lang">{{ l.name }}</span>
    </span>
    <strong>Bước tiếp theo: thêm Kinh Thánh cho ngôn ngữ của bạn</strong>
    <span>
      {{ added }} bản dịch miễn phí {{ packBaseUrl ? 'để tải về và nạp vào ứng dụng' : 'sắp mở tải' }}.
      Xem danh sách →
    </span>
  </a>
</template>

<style scoped>
.step {
  display: block;
  margin: 28px 0 36px;
  padding: 24px 26px;
  background: #0c0c0d;
  color: #d5cfc2 !important;
  text-decoration: none !important;
}

.step:hover {
  background: #1b1815;
}

.step__names {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  color: #cf9b3f;
  font-weight: 600;
}

.step strong {
  display: block;
  margin: 10px 0 4px;
  color: #f4f1ea;
  font-size: 1.3rem;
  line-height: 1.35;
}
</style>
