import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { watch, onMounted } from 'vue'
import './style.css'
import './products.css'
import './components/home/home.css'
import './components/community/community.css'

import { parsePage } from '../i18n'
import Layout from './Layout.vue'

import Screenshots from './components/Screenshots.vue'
import DownloadCard from './components/DownloadCard.vue'
import WhyKoinonia from './components/WhyKoinonia.vue'
import CommunityPage from './components/community/CommunityPage.vue'
import CommunityGuide from './components/community/CommunityGuide.vue'
import HomeExperience from './components/HomeExperience.vue'
import ProductJourney from './components/products/ProductJourney.vue'
import ProductPage from './components/products/ProductPage.vue'
import BiblePacks from './components/products/BiblePacks.vue'
import SongPacks from './components/products/SongPacks.vue'
import VideoLessons from './components/products/VideoLessons.vue'
import BibleNextStep from './components/products/BibleNextStep.vue'

export default {
  extends: DefaultTheme,
  Layout,
  setup() {
    // Trang chủ và nhóm trang Sản phẩm dùng tông tối riêng — xem style.css
    // khối "html.koinonia-dark-home". Toggle theo trang thay vì hard-code
    // trong CSS toàn cục để các trang Hướng dẫn/FAQ/Tải xuống/Cộng đồng
    // KHÔNG bị đổi màu theo.
    //
    // So theo trang gốc (đã bỏ tiền tố ngôn ngữ và base) nên đúng cho mọi
    // ngôn ngữ, cả khi chạy dev lẫn trên GitHub Pages.
    const { page } = useData()
    const syncHomeClass = () => {
      const { route } = parsePage(page.value.relativePath)
      const dark = !page.value.isNotFound && (route === '/' || route.startsWith('/products/'))
      document.documentElement.classList.toggle('koinonia-dark-home', dark)
    }
    onMounted(syncHomeClass)
    watch(() => page.value.relativePath, syncHomeClass)
  },
  enhanceApp({ app }) {
    app.component('Screenshots', Screenshots)
    app.component('DownloadCard', DownloadCard)
    app.component('WhyKoinonia', WhyKoinonia)
    app.component('CommunityPage', CommunityPage)
    app.component('CommunityGuide', CommunityGuide)
    app.component('HomeExperience', HomeExperience)
    app.component('ProductJourney', ProductJourney)
    app.component('ProductPage', ProductPage)
    app.component('BiblePacks', BiblePacks)
    app.component('SongPacks', SongPacks)
    app.component('VideoLessons', VideoLessons)
    app.component('BibleNextStep', BibleNextStep)
  }
}
