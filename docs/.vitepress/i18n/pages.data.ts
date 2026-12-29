import type { PageMap } from './index'
import { listPages } from './pages'

/** Đưa danh sách trang đang có sang phía trình duyệt (data loader của VitePress). */
declare const data: PageMap
export { data }

export default {
  watch: ['../../**/*.md'],
  load: (): PageMap => listPages()
}
