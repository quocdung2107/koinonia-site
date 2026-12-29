<script setup lang="ts">
import { withBase } from 'vitepress'
import { biblePacks, languages, songs, steps } from '../../../data/products'

const colors = ['create', 'tv', 'band', 'control']
const added = biblePacks.filter((p) => p.download).length
</script>

<template>
  <div class="kp">
    <header class="hero">
      <img
        :src="withBase('/products/hero.webp')"
        width="1921"
        height="976"
        alt="Hội trường với ba màn chiếu cùng câu Giăng 1:1 bằng tiếng Anh, tiếng Việt và tiếng Hàn, một điện thoại đang điều khiển."
      />
      <div class="hero__text">
        <h1>Làm quen với Koinonia <span>qua bốn bước</span></h1>
        <p>Mỗi bước một trang, xong bước này thì sang bước kế. Muốn xem phần nào trước cũng được.</p>
      </div>
    </header>

    <ol class="path">
      <li v-for="(s, i) in steps" :key="s.link" :style="{ '--c': `var(--c-${colors[i]})` }">
        <div class="path__text">
          <span class="path__line" aria-hidden="true" />
          <span class="path__n">{{ i + 1 }}</span>
          <h2>{{ s.title }}</h2>
          <p>{{ s.text }}</p>
          <a class="kp-btn" :class="{ 'kp-btn--main': i === 0 }" :href="withBase(s.link)">{{ s.cta }}</a>
        </div>

        <a class="path__art" :href="withBase(s.link)" tabindex="-1" aria-hidden="true">
          <img v-if="i === 0" :src="withBase('/products/laptop.webp')" width="920" height="590" alt="" loading="lazy" />
          <span v-else-if="i === 1" class="path__langs">
            <span v-for="l in languages" :key="l.lang" :lang="l.lang">{{ l.name }}</span>
            <small>{{ added }} bản dịch để thêm, {{ languages.length }} ngôn ngữ</small>
          </span>
          <span v-else-if="i === 2" class="path__covers">
            <img v-for="x in songs" :key="x.id" :src="withBase(x.cover)" width="1280" height="720" alt="" loading="lazy" />
          </span>
          <img v-else :src="withBase('/products/operator.webp')" width="1264" height="590" alt="" loading="lazy" />
        </a>
      </li>
    </ol>

    <p class="kp-end">
      Vướng ở bước nào thì xem <a :href="withBase('/guide/troubleshooting')">Xử lý sự cố</a> hoặc
      <a :href="withBase('/support')">nhắn cho chúng tôi</a>.
    </p>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
}

.hero img {
  display: block;
  width: 100%;
  height: clamp(460px, 88vh, 900px);
  object-fit: cover;
  object-position: 42% 30%;
}

.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(12, 12, 13, 0) 52%, rgba(12, 12, 13, 0.82) 82%, #0c0c0d 100%);
}

.hero__text {
  position: absolute;
  z-index: 1;
  left: 0;
  right: 0;
  bottom: 0;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 var(--pad) 34px;
}

.hero h1 {
  text-wrap: wrap;
}

.hero h1 span {
  display: block;
}

.hero p {
  max-width: 52ch;
  margin-top: 16px;
  font-size: 1.1rem;
  color: var(--text-1);
}

/* Đường tín hiệu nối bốn bước, tiếp ý "bản đồ tín hiệu" của trang chủ. */
.path {
  max-width: 1240px;
  margin: 0 auto;
  padding: 56px var(--pad) 0;
  list-style: none;
}

.path li {
  position: relative;
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: 56px;
  align-items: center;
  padding: 0 0 88px 76px;
}

/* Đường tín hiệu, màu theo từng bước. */
.path__line {
  position: absolute;
  left: 21px;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--c);
}

.path li:first-child .path__line {
  top: calc(50% - 44px);
}

.path li:last-child .path__line {
  bottom: calc(50% + 44px);
}

.path__n {
  position: absolute;
  left: 0;
  top: calc(50% - 44px);
  width: 45px;
  height: 45px;
  margin-top: -22px;
  background: var(--c);
  color: #100b08;
  font-weight: 700;
  font-size: 1.35rem;
  line-height: 45px;
  text-align: center;
}

.path h2 {
  font-size: clamp(1.7rem, 3.2vw, 2.5rem);
}

.path p {
  max-width: 44ch;
  margin: 14px 0 24px;
}

.path__art {
  display: block;
  color: inherit;
  text-decoration: none;
}

.path__art > img {
  display: block;
  width: 100%;
  height: auto;
}

.path__langs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 26px;
  padding: 34px 34px 28px;
  background: var(--c);
  color: #100b08;
  font-size: clamp(1.5rem, 3.1vw, 2.45rem);
  font-weight: 700;
  line-height: 1.35;
}

.path__langs small {
  width: 100%;
  margin-top: 14px;
  font-size: 1rem;
  font-weight: 500;
}

.path__covers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.path__covers img {
  display: block;
  width: 100%;
  height: auto;
}

@media (max-width: 860px) {
  .path {
    padding-top: 36px;
  }

  .path li {
    grid-template-columns: 1fr;
    gap: 22px;
    padding: 0 0 56px 46px;
  }

  .path__line {
    left: 14px;
  }

  .path li:first-child .path__line {
    top: 0;
  }

  .path li:last-child .path__line {
    display: none;
  }

  .path__n {
    top: 0;
    width: 31px;
    height: 31px;
    margin-top: 0;
    font-size: 1rem;
    line-height: 31px;
  }

  .path p {
    margin: 10px 0 18px;
  }

  .path__langs {
    padding: 22px;
  }
}
</style>
