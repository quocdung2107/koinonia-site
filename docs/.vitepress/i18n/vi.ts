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
    appMap: 'Tổng quan giao diện',

    bible: 'Kinh Thánh & soạn bài',
    reader: 'Đọc Kinh Thánh',
    search: 'Tìm kiếm',
    notes: 'Ghi chú & Chủ đề',
    notebook: 'Sổ tay',
    bibleData: 'Bản dịch Kinh Thánh',

    slidesGroup: 'Soạn slide',
    projects: 'Phiên',
    studio: 'Soạn',
    content: 'Thêm nội dung',
    songs: 'Bài hát',
    design: 'Thiết kế',
    slides: 'Lớp & Định dạng',
    animation: 'Hoạt cảnh & Chuyển cảnh',
    backgrounds: 'Nền động',
    groups: 'Nhóm & Khoá Nhóm',
    modelLibrary: 'Slide đã lưu',

    presenting: 'Trình chiếu',
    outputs: 'Màn hình chiếu & Luồng',
    controller: 'Cửa sổ Điều khiển',
    liveNotes: 'Ghi trực tiếp',
    overlays: 'Lớp phủ',
    groupPlayback: 'Kịch bản chạy theo Nhóm',
    remote: 'Điện thoại',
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
    /** Tên tiếng của hai TV, ghép vào câu "hai TV là tiếng … và tiếng …". */
    tongues: { vi: 'Việt', en: 'Anh', ko: 'Hàn', es: 'Tây Ban Nha', zh: 'Hoa' },

    hall: {
      label: 'Hội trường trong giờ nhóm',
      next: 'Tiếp',
      prev: 'Lùi',
      again: 'Xem lại từ đầu',
      band: 'Màn ban hát',
      left: 'Tiếng chiếu trên TV bên trái',
      right: 'Tiếng chiếu trên TV bên phải',
      prepare: 'Chuẩn bị: Amazing Grace',
      thanks: 'Cảm ơn ban hát!',
      nextLine: 'Câu kế',
      welcome: 'Mời bạn ngồi vào bàn máy. Bấm Tiếp để bắt đầu buổi nhóm.',
      genesis: (main: string, left: string, right: string) =>
        left === right
          ? `Màn giữa là tiếng ${main}, hai TV là tiếng ${left}. Bạn chỉ bấm có một lần.`
          : `Màn giữa là tiếng ${main}, hai TV là tiếng ${left} và tiếng ${right}. Bạn chỉ bấm có một lần.`,
      song: 'Tới giờ hát. Hai TV chiếu giống màn chính, còn ban hát thấy trước câu sắp hát.',
      john: 'Mục sư lên giảng. Hội chúng đọc Kinh Thánh, màn ban hát vẫn giữ lời bài vừa rồi.',
      goodbye: 'Buổi nhóm xong rồi. Bấm Tiếp để xem Koinonia giúp được gì trong tuần.'
    },

    about: {
      title: 'Koinonia là phần mềm trình chiếu cho Hội Thánh',
      text: 'Đọc và tra Kinh Thánh, soạn slide, rồi chiếu lên máy chiếu hay TV: bạn làm hết trong một chỗ. Khỏi phải mở phần mềm này để tìm câu, phần mềm kia để làm slide, rồi thêm một phần mềm nữa để chiếu.',
      facts: [
        'Miễn phí cho cá nhân và Hội Thánh',
        'Không có Internet vẫn chạy',
        'Cài được trên Windows, macOS và Linux',
        'Có sẵn Kinh Thánh Tiếng Việt 1925 và King James'
      ]
    },

    prepare: {
      title: 'Trong tuần: soạn bài hát, Kinh\u00a0Thánh, bài\u00a0giảng',
      text: 'Hai ô đầu gõ được thật, bạn thử luôn ở đây.',
      song: {
        title: 'Bài hát',
        text: 'Dán lời vào, mỗi đoạn cách nhau một dòng trống. Koinonia nhận ra phiên khúc, điệp khúc và chia thành slide cho bạn.',
        input: 'Lời bài hát',
        hint: 'Ở đây chỉ chia theo dòng trống. Trong phần mềm, bạn chỉnh được thứ tự hát, số dòng, cỡ chữ và nền.',
        more: (n: number) => `và ${n} slide nữa`
      },
      bible: {
        title: 'Kinh Thánh',
        text: 'Nhớ vài chữ là tìm ra câu, gõ không dấu cũng được. Chọn câu nào thì câu đó thành slide, có sẵn địa chỉ.',
        input: 'Tìm câu Kinh Thánh',
        sample: 'duc chua troi yeu',
        none: 'Trang này chỉ để sẵn mười hai câu, chưa có câu bạn tìm. Gõ thử “su sang” hoặc “met moi”.',
        hint: 'Trang này để sẵn mười hai câu cho bạn thử. Trong phần mềm có đủ cả Kinh Thánh.'
      },
      sermon: {
        title: 'Bài giảng',
        text: 'Viết dàn bài trong Sổ tay ngay cạnh Kinh Thánh. Gõ địa chỉ trong ngoặc vuông, câu Kinh Thánh tự vào slide.',
        input: 'Sổ tay bài học',
        lines: ['Đức Chúa Trời yêu thế gian', 'Ngài ban cho trước khi ta biết xin', '[GIA 3:16]'],
        hint: 'Sửa bài rồi thì bấm Sinh lại, slide được thay đúng chỗ cũ.'
      },
      pptx: 'Đã có slide PowerPoint? Koinonia mở được file .pptx để bạn sửa tiếp.'
    },

    flow: {
      title: 'Mỗi màn hình chiếu một nội dung riêng',
      text: 'Đây là buổi nhóm ở đầu trang, mỗi hàng là một lần bấm Tiếp. Màn nào chiếu gì bạn xếp trước ở nhà, tới giờ nhóm chỉ còn bấm. Phần này trong Koinonia tên là Luồng màn hình.',
      columns: { main: 'Màn chính', left: 'TV trái', right: 'TV phải', band: 'Ban hát' },
      actions: { show: 'Slide khác', mirror: 'Sao chiếu', hold: 'Giữ nguyên' },
      kinds: { welcome: 'Lời chào', genesis: 'Kinh Thánh', song: 'Bài hát', john: 'Kinh Thánh', goodbye: 'Lời chào' },
      link: 'Đọc cách xếp Luồng màn hình'
    },

    phone: {
      title: 'Mục sư và ban hát tự chuyển slide bằng điện thoại',
      text: 'Quét mã QR rồi nhập mã PIN là dùng được, không phải cài gì lên điện thoại. Người ngồi máy duyệt từng điện thoại và chọn ai được bấm phần nào.',
      roles: {
        pastor: { name: 'Mục sư', text: 'Tiến, lùi các slide bài giảng. Có lỡ tay cũng không chạy sang phần khác.' },
        band: { name: 'Ban hát', text: 'Điều khiển màn riêng của ban hát, chỉ trong phần thánh ca.' },
        interpreter: { name: 'Người phiên dịch', text: 'Xem màn chiếu ngay trên điện thoại. Có mã PIN là xem được.' }
      },
      first: 'Về đầu',
      last: 'Đến cuối',
      watch: 'Chỉ xem, không có nút bấm'
    },

    app: {
      title: 'Còn đây là chỗ của người ngồi máy',
      text: 'Slide đang chiếu ở giữa, slide trước và slide kế ở hai bên. Lỡ thấy sai chính tả thì cứ sửa, hội chúng chỉ thấy bản mới sau khi bạn bấm Đồng bộ.',
      alt: 'Cửa sổ Điều khiển của Koinonia đang phát một bài hát',
      caption: (version: string) => `Cửa sổ Điều khiển trong Koinonia ${version}.`,
      videos: (n: number) => `Xem ${n} video hướng dẫn`
    },

    more: {
      title: 'Còn làm được gì nữa?',
      items: [
        { image: '01-loi-theo-nhac', link: '/guide/group-playback#loi-theo-nhac', title: 'Lời đổi màu theo tiếng hát', text: 'Koinonia nghe bản nhạc và căn lời ngay trên máy của bạn.' },
        { image: '05-ghi-truc-tiep', link: '/guide/live-notes', title: 'Ghi bài giảng lên màn chiếu', text: 'Gõ một dòng, bấm Enter là hội chúng thấy. Gõ địa chỉ là ra câu Kinh Thánh.' },
        { image: '07-hop-am', link: '/guide/songs#trang-hop-am', title: 'Trang hợp âm cho ban nhạc', text: 'Dịch giọng, đặt capo, in ra hoặc xem trên điện thoại.' },
        { image: '04-bo-dung-san', link: '/guide/design', title: 'Chọn một bộ là slide đẹp', text: 'Mười ba bộ dựng sẵn cho mùa lễ và ngày thường.' }
      ]
    },

    faq: {
      title: 'Mấy câu hay được hỏi',
      items: {
        free: { q: 'Có thật là miễn phí không?', a: 'Miễn phí cho cá nhân, Hội Thánh và mục đích phi lợi nhuận. Không quảng cáo, không có gói trả tiền.' },
        single: { q: 'Hội Thánh tôi chỉ có một máy chiếu, dùng được không?', a: 'Được. Một máy chiếu là đủ. Sau này có thêm TV thì bạn thêm một màn hình trong Cài đặt Phiên.' },
        offline: { q: 'Nhà thờ không có Internet thì sao?', a: 'Vẫn đọc, soạn và chiếu bình thường. Muốn điều khiển bằng điện thoại thì điện thoại và máy tính ở chung một mạng Wi-Fi, mạng đó không cần ra Internet.' },
        pptx: { q: 'Slide PowerPoint cũ có dùng lại được không?', a: 'Được. Chữ, ảnh, hình và phần lớn hoạt cảnh giữ lại và sửa được. Video, âm thanh, SmartArt và biểu đồ thì chưa.' },
        pc: { q: 'Máy tính cần mạnh cỡ nào?', a: 'Máy văn phòng bình thường là chạy tốt phần đọc và chiếu slide. Nền động nặng hơn; máy yếu thì bạn tắt đi được.' }
      },
      more: 'Xem các câu hỏi khác'
    },

    get: {
      title: 'Tải về, bấm thử một lượt trước Chúa Nhật',
      text: (platform: string) => `Có bản cho ${platform}. Trang tải xuống chỉ rõ máy nào dùng bản nào.`,
      phone: 'Koinonia cài trên máy tính. Bạn chép đường link này, gửi qua máy tính rồi mở để tải.',
      download: (version: string) => `Tải Koinonia ${version}`,
      copy: 'Chép link tải',
      copied: 'Đã chép link',
      guide: 'Đọc hướng dẫn cài đặt'
    }
  },

  /* ---------- Tải xuống ---------- */

  download: {
    released: (date: string) => `Phát hành ${date}`,
    latest: 'Mở trang tải bản mới nhất',
    /** Theo `kind` của từng file trong site.ts. */
    kinds: {
      msi: 'Trình cài MSI (x64)',
      dmgArm: 'DMG cho Apple Silicon (M1 trở lên)',
      dmg: 'DMG cho chip Intel',
      zip: 'Gói ZIP (x64)',
      appimage: 'AppImage (x86_64)',
      deb: 'Gói .deb (amd64)'
    },
    soon: (version: string) => `Bản ${version} cho macOS đang được chuẩn bị.`,
    older: (version: string) => `Tải bản ${version} cho macOS`,
    nextStep: 'Bước tiếp theo: thêm Kinh Thánh cho ngôn ngữ của bạn',
    nextStepReady: (n: number) => `${n} bản dịch miễn phí để tải về và nạp vào ứng dụng.`,
    nextStepSoon: (n: number) => `${n} bản dịch miễn phí sắp mở tải.`,
    nextStepLink: 'Xem danh sách'
  },

  /* ---------- Cộng đồng ---------- */

  community: {
    title: 'Bài hát các hội thánh chia sẻ',
    lead: 'Các hội thánh dùng Koinonia chia sẻ bài hát ở đây. Ai cần thì mở xem, chép lời hoặc tải về, không cần tài khoản.',
    toSongs: 'Tìm bài hát',
    toGive: 'Cùng đóng góp',
    newest: 'Bài mới được chia sẻ',
    /** Ba màn ở đầu trang, khi kho chưa đủ ba bài. */
    free: ['Bài đầu tiên là của hội thánh bạn?', 'Chỗ này còn trống', 'Để dành cho bài của hội thánh bạn'],

    songsTitle: 'Danh sách bài hát',
    guideLink: 'Cách nhập và chia sẻ bài hát',
    loading: 'Đang tải danh sách bài hát…',
    error: 'Chưa tải được danh sách bài hát. Kiểm tra kết nối Internet rồi thử lại.',
    retry: 'Tải lại',
    empty: 'Chưa có bài hát nào được chia sẻ.',
    emptyLink: 'Xem cách chia sẻ bài đầu tiên',
    noMatch: 'Không có bài nào khớp. Thử gõ ít chữ hơn, không dấu cũng được.',
    search: 'Tìm theo tên bài, tác giả hoặc lời',
    find: 'Tìm',
    tooShort: 'Gõ ít nhất hai chữ cái rồi bấm Tìm.',
    mostViewed: 'Được xem nhiều trong 30 ngày qua',
    resultsFor: (words: string) => `Kết quả cho “${words}”`,
    pick: 'Bấm một bài để xem lời.',
    more: 'Xem thêm',

    sharedBy: (church: string) => `Do ${church} chia sẻ`,
    loadingSong: 'Đang tải lời…',
    songError: 'Chưa tải được bài này.',
    chords: 'Hợp âm',
    copy: 'Sao chép lời',
    copied: 'Đã sao chép',
    download: 'Tải bài cho Koinonia',
    fileName: 'bai-hat',
    /** Hai câu này tự ẩn khi bản trong site.release đã tới bản `since` (xem site.community). */
    fileNote: (version: string, since: string) => `Bản ${version} chưa nhập được tệp bài hát. Trong lúc chờ bản ${since}, bạn sao chép lời rồi dán vào Nhập hàng loạt.`,
    fileNoteLink: 'Xem cách nhập',
    notYet: (version: string, since: string) => `Có từ Koinonia ${since}. Bản ${version} đang tải về chưa có phần này.`,
    report: 'Bài này ghi sai hoặc chưa được phép chia sẻ? Nhắn cho chúng tôi',
    sections: { verse: 'Phiên khúc', chorus: 'Điệp khúc', preChorus: 'Tiền điệp khúc', bridge: 'Câu nối', intro: 'Dạo đầu', ending: 'Kết', tag: 'Tag' },

    give: {
      title: 'Bạn góp được gì cho Koinonia?',
      text: 'Koinonia miễn phí. Thứ giúp nó tốt lên là bài hát, chuyện thật trong buổi nhóm và người rành tiếng.',
      /** Chữ trên hai slide minh hoạ. */
      slides: { song: 'Bài hát của hội thánh bạn', songNote: 'Hội thánh khác cùng hát', feedback: '“Chúa Nhật rồi, tôi bấm Tiếp mà…”' },
      items: {
        song: {
          who: 'Hội thánh bạn có bài hay muốn chia sẻ',
          text: 'Chia sẻ bài từ Bộ sưu tập trong Koinonia, hội thánh khác mở trang này là thấy. Chỉ đưa lên những bài hội thánh được phép chia sẻ.',
          link: 'Xem cách chia sẻ bài'
        },
        feedback: {
          who: 'Bạn ngồi máy Chúa Nhật và vướng chỗ nào đó',
          text: 'Kể lại lúc đó bạn định làm gì và màn hình hiện ra gì. Một tình huống thật giúp chúng tôi sửa đúng chỗ.',
          link: 'Gửi góp ý hoặc báo lỗi'
        },
        interface: {
          who: 'Hội thánh bạn nói một thứ tiếng khác',
          text: 'Koinonia xuất sẵn tệp mẫu để dịch giao diện, không cần biết lập trình. Dịch xong nhập vào là dùng được ngay. Phần này chỉ dịch nút bấm và lời hướng dẫn, không dịch Kinh Thánh.',
          link: 'Xem cách dịch giao diện'
        },
        website: {
          who: 'Bạn rành tiếng Hàn, Tây Ban Nha hoặc Hoa',
          text: 'Lời chào bằng ba thứ tiếng này ở trang chủ cần người bản ngữ đọc lại. Thấy câu nào nghe chưa tự nhiên thì nhắn cho chúng tôi. Bạn muốn dịch cả trang web sang tiếng của mình cũng được.',
          link: 'Nhắn cho chúng tôi'
        }
      }
    },

    /* Trang /community-guide */
    guide: {
      back: 'Cộng đồng',
      title: 'Nhập bài hát, chia sẻ bài hát',
      lead: 'Bài hát lấy ở đâu cũng đưa vào Koinonia được, miễn là bạn chép được lời. Hội thánh bạn có bài muốn chia sẻ thì xem phần thứ hai.',
      take: {
        title: 'Nhập bài hát vào Koinonia',
        text: 'Lời có thể chép từ trang web, tài liệu Word, tin nhắn, trang Cộng đồng này, hoặc do bạn tự gõ. Có ba cách đưa vào.',
        ways: {
          bulk: {
            title: 'Nhập hàng loạt',
            text: 'Dùng được ngay với bản Koinonia đang tải về. Bạn dán lời, Koinonia chia thành slide.',
            stepsHtml: [
              'Chép lời bài hát từ nguồn bạn có.',
              'Trong Koinonia, mở một Phiên, bấm <b>+ Thêm nội dung</b>, chọn <b>Nhập hàng loạt</b>, kiểu <b>Bài hát</b>.',
              'Dán lời vào, mỗi đoạn cách nhau một dòng trống. Đầu đoạn có nhãn như <b>Phiên khúc 1:</b> hay <b>[Điệp khúc]</b> thì Koinonia nhận ra, không có nhãn thì tính là phiên khúc.',
              'Điền <b>Thứ tự hát</b> nếu có đoạn hát lại, ví dụ V1 C V2 C.',
              'Bấm <b>Xem trước…</b> để chỉnh, hoặc <b>Tạo Slide</b> để có slide ngay.'
            ]
          },
          file: {
            title: 'Nhập tệp',
            text: 'Giữ được cả hợp âm. Nhận tệp tải từ trang Cộng đồng, và tệp ChordPro, OpenLyrics hay .txt từ nơi khác.',
            stepsHtml: [
              'Chép tệp bài hát vào máy có Koinonia.',
              'Mở <b>Thư viện Phiên</b> ở thanh trên cùng, chọn <b>Bộ sưu tập</b>, bấm <b>Nhập tệp…</b>'
            ]
          },
          app: {
            title: 'Lấy bài các hội thánh đã chia sẻ',
            text: 'Lấy ngay trong Koinonia, còn nguyên hợp âm, bản dịch và thứ tự hát. Bài vào Bộ sưu tập của bạn.',
            stepsHtml: [
              'Mở <b>Thư viện Phiên</b> ở thanh trên cùng, chọn <b>Bài hát chia sẻ</b>. Không thấy mục này thì đổi sang chế độ <b>Đầy đủ</b> ở Cài đặt, mục Chung.',
              'Tìm bài rồi bấm <b>Lấy về</b>.'
            ]
          }
        },
        exampleText: 'Lời bạn dán vào',
        exampleSlides: 'Slide Koinonia chia ra',
        more: 'Đọc thêm về Nhập hàng loạt'
      },
      share: {
        title: 'Chia sẻ bài của hội thánh',
        text: 'Mỗi hội thánh đăng ký và được duyệt một lần. Sau đó muốn chia sẻ bài nào là tự làm. Bài đã chia sẻ thì ai có Internet cũng xem và lấy về được.',
        stepsHtml: [
          'Mở <b>Thư viện Phiên</b>, chọn <b>Bộ sưu tập</b>, bấm <b>Công khai…</b> ở bài bạn chọn. Cần chế độ <b>Đầy đủ</b>, đổi ở Cài đặt, mục Chung.',
          'Lần đầu, đăng nhập bằng Google và đăng ký tên hội thánh, rồi chờ duyệt.',
          'Điền tác giả và nguồn, xem lại phần mọi người sẽ thấy, đánh dấu xác nhận hội thánh có quyền chia sẻ bài, rồi bấm <b>Công khai</b>.'
        ],
        know: {
          rights: { q: 'Bài nào thì chia sẻ được?', a: 'Bài hội thánh tự sáng tác, bài đã được tác giả cho phép, hoặc bài đã hết thời hạn bảo hộ.' },
          seen: { q: 'Người khác thấy những gì?', a: 'Lời, hợp âm, tác giả, nguồn, tên và tỉnh thành của hội thánh. Email, ghi chú, thẻ và cách trình chiếu thì không.' },
          remove: { q: 'Đổi ý thì sao?', a: 'Bấm “Gỡ công khai” ở bài đó, lúc nào cũng được. Bản mà người khác đã lấy về vẫn còn ở máy họ.' },
          report: { q: 'Thấy một bài có vấn đề?', a: 'Bài ghi sai tác giả, chưa được phép chia sẻ hoặc không phù hợp thì nhắn cho chúng tôi ở trang Hỗ trợ, kèm tên bài. Trong ứng dụng thì bấm Báo ở bài đó.' }
        }
      },
      end: {
        title: 'Làm theo mà vẫn vướng?',
        text: 'Nhắn cho chúng tôi biết bạn dừng ở bước nào, kèm ảnh chụp màn hình thì càng dễ tìm ra chỗ sai.',
        support: 'Nhắn cho chúng tôi',
        songs: 'Về danh sách bài hát'
      }
    }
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
        text: 'Miễn phí cho Windows, macOS và Linux. Mở lên là soạn được ngay, có sẵn Kinh Thánh 1925 và King James.',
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
        text: 'Tải một bài mẫu, mở trong Koinonia và bấm Chạy. Slide tự chuyển đúng đoạn, đúng điệp khúc.',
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
      'Ở tab <b>Soạn</b>, bấm <b>Thêm nội dung</b>, chọn tab <b>Gói nhóm</b>.',
      'Chọn file <code>.kgroup</code> vừa tải rồi bấm <b>Nhập</b>. Bài nằm ở cuối Phiên.',
      'Bấm <b>Trình chiếu</b>, chọn bài ở mục <b>Kịch bản</b> và bấm <b>Chạy</b>.'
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
      `Video quay bằng Koinonia ${video}. Bản ${current} có thêm tính năng mới, nên vài nút trong video đã đổi chỗ hoặc đổi tên.`,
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
        text: 'Dán lời, xếp thứ tự hát, lưu vào Bộ sưu tập và in trang hợp âm.'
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
    notes: {} as Record<string, string>,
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
