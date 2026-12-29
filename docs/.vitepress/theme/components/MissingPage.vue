<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { findPage, languages, messagesFor, parsePage, prefixed } from '../../i18n'
import { data as pages } from '../../i18n/pages.data'

/**
 * Thay trang 404 mặc định. Nếu trang có thật mà chỉ chưa dịch (vd bấm đổi sang
 * English ở một trang mới viết), mời người đọc mở bản đang có.
 */
const route = useRoute()

// File 404.html dựng sẵn dùng chung cho mọi địa chỉ, nên chỉ biết đang ở ngôn
// ngữ nào sau khi trang chạy trong trình duyệt.
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const here = computed(() => parsePage(mounted.value ? route.path.replace(withBase('/'), '') : ''))
const t = computed(() => messagesFor(here.value.key))
const other = computed(() => (mounted.value ? findPage(here.value.route, here.value.key, pages) : undefined))
</script>

<template>
  <div class="missing">
    <template v-if="other">
      <h1>{{ t.missing.untranslatedTitle(languages[here.key].label) }}</h1>
      <p>{{ t.missing.untranslatedText }}</p>
      <a :href="withBase(prefixed(here.route, other))">{{ t.missing.readIn(languages[other].label) }}</a>
    </template>
    <template v-else>
      <h1>{{ t.missing.title }}</h1>
      <p>{{ t.missing.text }}</p>
      <a :href="withBase(prefixed('/', here.key))">{{ t.missing.home }}</a>
    </template>
  </div>
</template>

<style scoped>
.missing {
  max-width: 640px;
  margin: 0 auto;
  padding: 96px 24px 128px;
  text-align: center;
}

.missing h1 {
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.3;
}

.missing p {
  margin: 12px 0 28px;
  color: var(--vp-c-text-2);
}

.missing a {
  display: inline-block;
  padding: 11px 22px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 10px;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
