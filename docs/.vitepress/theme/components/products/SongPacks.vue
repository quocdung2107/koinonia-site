<script setup lang="ts">
import { withBase } from 'vitepress'
import { songs } from '../../../data/products'
</script>

<template>
  <div class="songs">
    <article v-for="s in songs" :key="s.id">
      <img :src="withBase(s.cover)" width="1280" height="720" :alt="`Slide bìa: ${s.title}`" />
      <div class="songs__row">
        <div>
          <h2>{{ s.title }}</h2>
          <p>{{ s.learn }}</p>
        </div>
        <a v-if="s.file" class="kp-btn kp-btn--main" :href="s.file.url">Tải về · {{ s.file.size }}</a>
        <span v-else class="kp-soon">Sắp có</span>
      </div>
    </article>
  </div>

  <section class="how">
    <h2>Mở trong Koinonia</h2>
    <ol>
      <li>Mở Phiên của bạn trong Studio, bấm <b>Thêm nội dung</b>, chọn tab <b>Gói nhóm</b>.</li>
      <li>Chọn file <code>.kgroup</code> vừa tải rồi bấm <b>Nhập</b>. Bài nằm ở cuối Phiên.</li>
      <li>Mở cửa sổ <b>Điều khiển</b>, chọn bài ở dải Kịch bản và bấm <b>Chạy</b>.</li>
    </ol>
    <p>
      Thích bài nào thì sửa lời, đổi hình và lưu lại cho Hội Thánh mình. Muốn tự làm từ đầu, xem
      <a :href="withBase('/guide/group-playback')">Kịch bản chạy theo Nhóm</a>.
    </p>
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
