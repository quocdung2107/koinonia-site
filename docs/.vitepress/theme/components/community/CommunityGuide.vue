<script setup lang="ts">
import { computed } from 'vue'
import { site } from '../../../site'
import { song, splitSong } from '../../../data/home'
import { useI18n } from '../../../i18n/useI18n'
import HomeSlide from '../home/HomeSlide.vue'
import { inRelease } from './songs'

/** Hai việc của người mới: nhập bài hát từ bất kỳ nguồn nào, và chia sẻ bài của hội thánh mình. */
const { t, link } = useI18n()
const g = computed(() => t.value.community.guide)
const slides = splitSong(song.sample)
const notYet = computed(() => (inRelease ? '' : t.value.community.notYet(site.release.version, site.community.since)))
</script>

<template>
  <div class="kh kc">
    <header class="part part--plum">
      <div class="wrap hero hero--guide">
        <a class="hero__back" :href="link('/community')">{{ g.back }}</a>
        <h1>{{ g.title }}</h1>
        <p class="lead">{{ g.lead }}</p>
        <div class="actions">
          <a class="btn btn--coral" href="#nhap-bai">{{ g.take.title }}</a>
          <a class="btn btn--ghost" href="#chia-se">{{ g.share.title }}</a>
        </div>
      </div>
    </header>

    <section id="nhap-bai" class="part part--white">
      <div class="wrap">
        <h2>{{ g.take.title }}</h2>
        <p class="lead">{{ g.take.text }}</p>
        <div v-for="(way, id) in g.take.ways" :key="id" class="way">
          <div class="way__name">
            <h3>{{ way.title }}</h3>
            <p>{{ way.text }}</p>
            <a v-if="id === 'bulk'" class="go" :href="link('/guide/content#nhap-hang-loat')">{{ g.take.more }}</a>
            <p v-else-if="notYet" class="soon">{{ notYet }}</p>
          </div>
          <ol>
            <li v-for="s in way.stepsHtml" :key="s"><span v-html="s" /></li>
          </ol>
          <div v-if="id === 'bulk'" class="example">
            <figure>
              <figcaption>{{ g.take.exampleText }}</figcaption>
              <pre lang="en">{{ song.sample }}</pre>
            </figure>
            <figure>
              <figcaption>{{ g.take.exampleSlides }}</figcaption>
              <div class="deck"><div v-for="s in slides" :key="s" class="card"><HomeSlide :text="s" scene="night" lang="en" /></div></div>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section id="chia-se" class="part part--apricot">
      <div class="wrap">
        <h2>{{ g.share.title }}</h2>
        <p class="lead">{{ g.share.text }}</p>
        <p v-if="notYet" class="soon">{{ notYet }}</p>
        <ol class="big">
          <li v-for="s in g.share.stepsHtml" :key="s"><span v-html="s" /></li>
        </ol>
        <dl class="know">
          <div v-for="k in g.share.know" :key="k.q">
            <dt>{{ k.q }}</dt>
            <dd>{{ k.a }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="part part--coral">
      <div class="wrap">
        <h2>{{ g.end.title }}</h2>
        <p class="lead">{{ g.end.text }}</p>
        <div class="actions">
          <a class="btn btn--main" :href="link('/support')">{{ g.end.support }}</a>
          <a class="btn" :href="link('/community#bai-hat')">{{ g.end.songs }}</a>
        </div>
      </div>
    </section>
  </div>
</template>
