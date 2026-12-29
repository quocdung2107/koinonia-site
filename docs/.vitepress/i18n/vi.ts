/**
 * Chữ tiếng Việt của menu, thanh bên và các component. Đây là BẢN GỐC: thêm câu
 * mới thì thêm ở đây trước, các ngôn ngữ khác thiếu câu nào sẽ tạm dùng câu của
 * ngôn ngữ dự phòng.
 *
 * Nội dung của từng trang nằm trong file Markdown, không nằm ở đây.
 * Cách thêm ngôn ngữ: xem HUONG-DAN-DICH.md ở gốc repo.
 */
type Link = (path: string) => string

export const vi = {
  site: {
    description:
      'Koinonia Bible: đọc Kinh Thánh, soạn bài và trình chiếu nhiều màn hình cho Hội Thánh. Miễn phí cho Windows, macOS và Linux.'
  },

  /** Kiểu ngày theo Intl.DateTimeFormat, vd 07/12/2026. */
  dateFormat: { day: '2-digit', month: '2-digit', year: 'numeric' } as Intl.DateTimeFormatOptions,

  /* ---------- Khung trang của VitePress ---------- */

  ui: {
    outline: 'Trên trang này',
    lastUpdated: 'Cập nhật lần cuối',
    prev: 'Trang trước',
    next: 'Trang sau',
    returnToTop: 'Lên đầu trang',
    sidebarMenu: 'Mục lục',
    darkMode: 'Giao diện',
    lightModeTitle: 'Chuyển sang giao diện sáng',
    darkModeTitle: 'Chuyển sang giao diện tối',
    langMenu: 'Đổi ngôn ngữ',
    skipToContent: 'Tới nội dung chính'
  },

  nav: {
    home: 'Trang chủ',
    download: 'Tải xuống',
    products: 'Sản phẩm',
    productsStart: 'Làm quen từng bước',
    productsBibles: 'Kinh Thánh theo ngôn ngữ',
    productsSlides: 'Bài hát mẫu có kịch bản',
    productsVideos: 'Video hướng dẫn',
    guide: 'Hướng dẫn',
    community: 'Cộng đồng',
    faq: 'FAQ',
    support: 'Hỗ trợ'
  },

  sidebar: {
    start: 'Bắt đầu',
    gettingStarted: 'Cài đặt & bắt đầu',
    appMap: 'Bản đồ ứng dụng',

    bible: 'Kinh Thánh & soạn bài',
    reader: 'Đọc Kinh Thánh',
    search: 'Tìm kiếm',
    notes: 'Ghi chú & Chủ đề',
    notebook: 'Sổ tay',
    bibleData: 'Bản dịch Kinh Thánh',

    slidesGroup: 'Soạn slide',
    projects: 'Phiên',
    studio: 'Studio',
    content: 'Thêm nội dung',
    design: 'Bố cục & Chủ đề',
    slides: 'Lớp & Định dạng',
    animation: 'Hoạt cảnh & Chuyển cảnh',
    backgrounds: 'Nền động',
    groups: 'Nhóm & Khóa Nhóm',
    modelLibrary: 'Thư viện Mẫu',

    presenting: 'Trình chiếu',
    outputs: 'Màn hình xuất & Luồng',
    controller: 'Cửa sổ Điều khiển',
    overlays: 'Lớp phủ',
    groupPlayback: 'Kịch bản chạy theo Nhóm',
    remote: 'Điều khiển bằng điện thoại',
    checklist: 'Checklist buổi nhóm',

    reference: 'Tham khảo',
    settings: 'Cài đặt',
    troubleshooting: 'Xử lý sự cố'
  },

  footer: {
    support: 'Hỗ trợ',
    privacy: 'Quyền riêng tư',
    terms: 'Điều khoản sử dụng'
  },

  /** Hiện khi mở một địa chỉ không có trang. */
  missing: {
    title: 'Không tìm thấy trang',
    text: 'Địa chỉ này không có trang nào.',
    home: 'Về trang chủ',
    /** Trang có thật, chỉ là chưa dịch sang ngôn ngữ đang xem. */
    untranslatedTitle: (language: string) => `Trang này chưa có bản ${language}`,
    untranslatedText: 'Bạn có thể đọc trang này bằng ngôn ngữ khác trong lúc chờ.',
    readIn: (language: string) => `Đọc bản ${language}`
  },

  /* ---------- Trang chủ ---------- */

  home: {
    open: 'Đọc Kinh Thánh, soạn bài và trình chiếu nhiều màn hình trong một ứng dụng dành cho Hội Thánh.',
    create:
      'Dán lời bài hát, chọn câu Kinh Thánh hoặc viết dàn bài trong Sổ tay. Koinonia sinh slide theo bố cục và chủ đề của Phiên, tự chia dòng và thu chữ cho vừa khung.',
    control:
      'Cửa sổ Điều khiển trên máy tính, hoặc điện thoại trong cùng mạng Wi-Fi. Mỗi người được cấp vai trò và chỉ thấy những nút được phép.',
    outputs:
      'Một máy tính xuất ra máy chiếu, TV, màn hình ban nhạc và điện thoại. Luồng màn hình quyết định mỗi nơi hiện slide nào.',
    present:
      'Một cú bấm Tiếp đưa mọi màn hình sang bước kế. Kịch bản theo Nhóm có thể chạy slide theo nhạc nền, hoạt cảnh và nền động chạy liền mạch giữa các slide.',
    community:
      'Giao diện tiếng Việt và tiếng Anh, tìm kiếm Kinh Thánh không dấu, chạy hoàn toàn trên máy. Miễn phí cho Hội Thánh và cộng đoàn Cơ Đốc.',
    end: (platform: string, version: string) => `Miễn phí · ${platform} · Phiên bản ${version}`,
    download: 'Tải xuống',
    guide: 'Hướng dẫn'
  },

  /* ---------- Tải xuống ---------- */

  download: {
    released: (date: string) => `Phát hành ${date}`,
    latest: 'Mở trang tải bản mới nhất',
    /** Theo `kind` của từng file trong site.ts. */
    kinds: {
      msi: 'Trình cài MSI (x64)',
      dmg: 'Ảnh đĩa DMG (x64)',
      zip: 'Gói ZIP (x64)',
      appimage: 'AppImage (x86_64)',
      deb: 'Gói .deb (amd64)'
    },
    nextStep: 'Bước tiếp theo: thêm Kinh Thánh cho ngôn ngữ của bạn',
    nextStepReady: (n: number) => `${n} bản dịch miễn phí để tải về và nạp vào ứng dụng.`,
    nextStepSoon: (n: number) => `${n} bản dịch miễn phí sắp mở tải.`,
    nextStepLink: 'Xem danh sách'
  },

  /* ---------- Cộng đồng ---------- */

  community: {
    loading: 'Đang tải danh sách bài hát…',
    errorHtml:
      'Chưa thể tải dữ liệu cộng đồng. Nếu bạn là quản trị viên, kiểm tra lại <code>community.supabaseUrl</code> / <code>supabaseAnonKey</code> trong <code>docs/.vitepress/site.ts</code>.',
    empty: 'Chưa có bài hát nào được chia sẻ.',
    copy: 'Sao chép',
    copied: 'Đã sao chép',
    download: 'Tải .txt',
    fileName: 'bai-hat'
  },

  /* ---------- Sản phẩm ---------- */

  products: {
    download: (size: string) => `Tải về · ${size}`,
    soon: 'Sắp có',

    heroAlt:
      'Hội trường với ba màn chiếu cùng câu Giăng 1:1 bằng tiếng Anh, tiếng Việt và tiếng Hàn, một điện thoại đang điều khiển.',
    heroTitle: 'Làm quen với Koinonia',
    heroTitle2: 'qua bốn bước',
    heroText: 'Mỗi bước một trang, xong bước này thì sang bước kế. Muốn xem phần nào trước cũng được.',
    counts: (translations: number, languages: number) =>
      `${translations} bản dịch để thêm, ${languages} ngôn ngữ`,
    endHtml: (link: Link) =>
      `Vướng ở bước nào thì xem <a href="${link('/guide/troubleshooting')}">Xử lý sự cố</a> hoặc <a href="${link('/support')}">nhắn cho chúng tôi</a>.`,

    railLabel: 'Bốn bước làm quen',
    stepNumber: (n: number) => `Bước ${n}`,
    lastStepLabel: 'Sẵn sàng cho Chúa nhật',
    lastStepTitle: 'In checklist buổi nhóm',

    /** Theo `id` trong data/products.ts. `short` là tên ngắn trên thanh bước. */
    steps: {
      install: {
        short: 'Cài ứng dụng',
        title: 'Cài Koinonia',
        text: 'Miễn phí cho Windows, macOS và Linux. Mở lên là vào thẳng Studio, có sẵn Kinh Thánh 1925 và King James.',
        cta: 'Tới trang tải'
      },
      bibles: {
        short: 'Thêm Kinh Thánh',
        title: 'Thêm Kinh Thánh cho ngôn ngữ của bạn',
        text: 'Số câu giữa các bản được xếp khớp nhau, nên hai hay ba ngôn ngữ lên màn chiếu cùng lúc vẫn đúng câu.',
        cta: 'Chọn bản dịch'
      },
      songs: {
        short: 'Chạy bài hát mẫu',
        title: 'Chạy thử một bài hát có kịch bản',
        text: 'Tải một bài mẫu, mở trong Studio và bấm Chạy. Slide tự chuyển đúng đoạn, đúng điệp khúc.',
        cta: 'Xem bài hát mẫu'
      },
      videos: {
        short: 'Học vận hành',
        title: 'Tự vận hành một buổi nhóm',
        text: 'Chín video ngắn, từ lần mở đầu tiên tới bấm slide bằng điện thoại.',
        cta: 'Xem các bài học'
      }
    }
  },

  /** Theo `id` trong data/products.ts. `learn` là điều người mới học được khi chạy bài này. */
  songs: {
    coverAlt: (title: string) => `Slide bìa: ${title}`,
    items: {
      'amazing-grace': {
        title: 'Amazing Grace',
        learn: 'Chạy lần lượt từng đoạn. Nên mở bài này trước.'
      },
      'blessed-assurance': {
        title: 'Blessed Assurance',
        learn: 'Điệp khúc soạn một lần, tự quay lại sau mỗi đoạn.'
      },
      'silent-night': {
        title: 'Silent Night',
        learn: 'Lời đổi theo file nhạc, không cần người bấm.'
      },
      'song-list': {
        title: 'Danh sách bài hát',
        learn: 'Bấm tên bài để chạy, hết bài tự về lại danh sách.'
      }
    },
    howTitle: 'Mở trong Koinonia',
    howStepsHtml: [
      'Mở Phiên của bạn trong Studio, bấm <b>Thêm nội dung</b>, chọn tab <b>Gói nhóm</b>.',
      'Chọn file <code>.kgroup</code> vừa tải rồi bấm <b>Nhập</b>. Bài nằm ở cuối Phiên.',
      'Mở cửa sổ <b>Điều khiển</b>, chọn bài ở dải Kịch bản và bấm <b>Chạy</b>.'
    ],
    howNoteHtml: (link: Link) =>
      `Thích bài nào thì sửa lời, đổi hình và lưu lại cho Hội Thánh mình. Muốn tự làm từ đầu, xem <a href="${link('/guide/group-playback')}">Kịch bản chạy theo Nhóm</a>.`
  },

  /** Theo `id` trong data/products.ts. */
  lessons: {
    watch: (title: string) => `Xem video: ${title}`,
    read: 'Đọc bài',
    download: (size: string) => `Tải video · ${size}`,
    captions: 'Phụ đề',
    /** Chỉ hiện khi video quay bằng phiên bản khác với bản đang cho tải. */
    versionNote: (video: string, current: string) =>
      `Video quay bằng Koinonia ${video}. Bản ${current} ở trang Tải xuống có giao diện cũ hơn, nên vài nút trong video chưa có hoặc mang tên khác.`,
    items: {
      meet: {
        title: 'Làm quen với Koinonia',
        text: 'Ba khu làm việc, cửa sổ Điều khiển, thiết lập cơ bản và phím tắt.'
      },
      'five-steps': {
        title: 'Năm bước đầu tiên',
        text: 'Tạo Phiên, chọn màn hình, thêm nội dung, chiếu và kết thúc.'
      },
      'bible-slides': {
        title: 'Kinh Thánh lên slide',
        text: 'Tìm câu, chọn câu, tạo slide và chọn cách hiện.'
      },
      songs: {
        title: 'Bài hát',
        text: 'Dán lời, xếp thứ tự hát, lưu vào Thư viện Bài hát và in trang hợp âm.'
      },
      'show-control': {
        title: 'Điều khiển khi chiếu',
        text: 'Chuẩn bị trước giờ nhóm, chuyển slide, bật lớp phủ và ẩn hình.'
      },
      outputs: {
        title: 'Nhiều màn hình chiếu',
        text: 'Mỗi màn một nội dung, một bản dịch Kinh Thánh riêng.'
      },
      design: {
        title: 'Thiết kế',
        text: 'Tạo bố cục và chủ đề riêng của hội thánh rồi áp vào slide.'
      },
      notes: {
        title: 'Sổ tay và Ghi trực tiếp',
        text: 'Soạn bài giảng trước, hoặc ghi lên màn hình ngay trong lúc giảng.'
      },
      phones: {
        title: 'Điện thoại',
        text: 'Bấm slide, xem hợp âm và ghi bài từ điện thoại cùng mạng Wi-Fi.'
      }
    }
  },

  bibles: {
    filterLabel: 'Lọc theo ngôn ngữ',
    all: 'Tất cả',
    wait: 'Các gói đang được kiểm tra lần cuối và sẽ mở tải ngay tại đây.',
    full: 'Đủ 66 sách',
    newTestament: 'Chỉ Tân Ước',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.vi',
    bundled: 'Có sẵn trong ứng dụng',
    printNumbering: 'Số câu như sách in',
    /** Ghi chú riêng cho từng gói, theo mã bản dịch. */
    notes: {
      POV1895: 'Koinonia 3.1.0 chưa hỗ trợ chữ viết từ phải sang trái trên slide.'
    } as Record<string, string>,
    howTitle: 'Nạp vào Koinonia',
    howStepsHtml: [
      'Giải nén gói vừa tải. Bên trong có file <code>.xml</code> và file <code>.books.json</code>.',
      'Vào <b>Cài đặt → Kinh Thánh</b>, bấm <b>Nạp bản dịch…</b> và chọn file <code>.xml</code>.',
      'Ở phần tên sách, chọn <b>Dùng file JSON</b> và chọn file <code>.books.json</code>, rồi bấm nạp.'
    ],
    howNoteHtml: (link: Link) =>
      `Các gói đã đối chiếu với kho văn bản công khai, chưa so từng câu với sách in. Hãy đọc thử vài đoạn quen thuộc trước khi chiếu. Trang này chỉ có bản thuộc phạm vi công cộng hoặc giấy phép mở; bản khác thì Hội Thánh có quyền dùng tự nạp theo <a href="${link('/guide/bible-data')}">cùng cách</a>.`
  }
}

export type Messages = typeof vi
