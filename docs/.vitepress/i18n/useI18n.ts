import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { localizePath, messagesFor } from './index'
import { data as pages } from './pages.data'

/**
 * Dùng trong component:
 *
 *   const { t, link } = useI18n()
 *   {{ t.products.soon }}   <a :href="link('/download')">
 *
 * `link` nhận địa chỉ gốc (không có /en), tự trỏ sang ngôn ngữ đang xem và tự
 * thêm base.
 */
export function useI18n() {
  const { localeIndex, lang } = useData()
  const t = computed(() => messagesFor(localeIndex.value))
  const link = (path: string) => withBase(localizePath(path, localeIndex.value, pages))
  return { t, link, lang, locale: localeIndex }
}
