import type { Messages } from './vi'

/**
 * English strings. Button and menu names follow the app's own English
 * interface (renderer/locales/en in koinonia-bible-app).
 */
export const en: Messages = {
  site: {
    description:
      'Koinonia Bible: read Scripture, prepare lessons and present on multiple screens at church. Free for Windows, macOS and Linux.'
  },

  dateFormat: { day: 'numeric', month: 'long', year: 'numeric' },

  ui: {
    outline: 'On this page',
    lastUpdated: 'Last updated',
    prev: 'Previous page',
    next: 'Next page',
    returnToTop: 'Return to top',
    sidebarMenu: 'Menu',
    darkMode: 'Appearance',
    lightModeTitle: 'Switch to light theme',
    darkModeTitle: 'Switch to dark theme',
    langMenu: 'Change language',
    skipToContent: 'Skip to content'
  },

  nav: {
    home: 'Home',
    download: 'Download',
    products: 'Products',
    productsStart: 'Get started step by step',
    productsBibles: 'Bibles by language',
    productsSlides: 'Sample songs with scripts',
    productsVideos: 'Video lessons',
    guide: 'Guide',
    community: 'Community',
    faq: 'FAQ',
    support: 'Support'
  },

  sidebar: {
    start: 'Getting started',
    gettingStarted: 'Install & first steps',
    appMap: 'App map',

    bible: 'Bible & lesson prep',
    reader: 'Reading the Bible',
    search: 'Search',
    notes: 'Notes & Topics',
    notebook: 'Study notebook',
    bibleData: 'Bible translations',

    slidesGroup: 'Building slides',
    projects: 'Projects',
    studio: 'Studio',
    content: 'Adding content',
    design: 'Layouts & Themes',
    slides: 'Layers & Format',
    animation: 'Animations & Transitions',
    backgrounds: 'Animated backgrounds',
    groups: 'Groups & Group Locks',
    modelLibrary: 'Model Library',

    presenting: 'Presenting',
    outputs: 'Outputs & Screen Flow',
    controller: 'Controller window',
    overlays: 'Overlays',
    groupPlayback: 'Group run scripts',
    remote: 'Phone remote control',
    checklist: 'Service checklist',

    reference: 'Reference',
    settings: 'Settings',
    troubleshooting: 'Troubleshooting'
  },

  footer: {
    support: 'Support',
    privacy: 'Privacy',
    terms: 'Terms of use'
  },

  missing: {
    title: 'Page not found',
    text: 'There is no page at this address.',
    home: 'Go to the home page',
    untranslatedTitle: (language) => `This page is not available in ${language} yet`,
    untranslatedText: 'You can read it in another language in the meantime.',
    readIn: (language) => `Read it in ${language}`
  },

  home: {
    open: 'Read Scripture, prepare lessons and present on multiple screens, all in one app made for the church.',
    create:
      'Paste song lyrics, pick Bible verses or write an outline in the Study notebook. Koinonia generates slides from your project’s layouts and theme, splitting lines and fitting the text for you.',
    control:
      'Run the service from the Controller window on the computer, or from a phone on the same Wi-Fi. Each person gets a role and sees only the buttons they are allowed to use.',
    outputs:
      'One computer feeds the projector, the TV, the band monitor and phones. Screen Flow decides which slide each one shows.',
    present:
      'One press of Next moves every screen to the next step. Group scripts can run slides in time with music, while animations and animated backgrounds flow from slide to slide.',
    community:
      'Interface in English and Vietnamese, accent-free Bible search, runs entirely on your computer. Free for churches and Christian communities.',
    end: (platform, version) => `Free · ${platform} · Version ${version}`,
    download: 'Download',
    guide: 'Read the guide'
  },

  download: {
    released: (date) => `Released ${date}`,
    latest: 'Open the latest release',
    kinds: {
      msi: 'MSI installer (x64)',
      dmg: 'DMG disk image (x64)',
      zip: 'ZIP archive (x64)',
      appimage: 'AppImage (x86_64)',
      deb: '.deb package (amd64)'
    },
    nextStep: 'Next step: add a Bible in your language',
    nextStepReady: (n) => `${n} free translations to download and import into the app.`,
    nextStepSoon: (n) => `${n} free translations, available to download soon.`,
    nextStepLink: 'See the list'
  },

  community: {
    loading: 'Loading songs…',
    errorHtml:
      'Community songs could not be loaded. If you run this site, check <code>community.supabaseUrl</code> / <code>supabaseAnonKey</code> in <code>docs/.vitepress/site.ts</code>.',
    empty: 'No songs have been shared yet.',
    copy: 'Copy',
    copied: 'Copied',
    download: 'Download .txt',
    fileName: 'song'
  },

  products: {
    download: (size) => `Download · ${size}`,
    soon: 'Coming soon',

    heroAlt:
      'A church hall with three screens showing John 1:1 in English, Vietnamese and Korean, controlled from a phone.',
    heroTitle: 'Get to know Koinonia',
    heroTitle2: 'in four steps',
    heroText: 'One page per step. Finish one and move on to the next, or start wherever you like.',
    counts: (translations, languages) => `${translations} translations to add, ${languages} languages`,
    endHtml: (link) =>
      `Stuck on a step? See <a href="${link('/guide/troubleshooting')}">Troubleshooting</a> or <a href="${link('/support')}">write to us</a>.`,

    railLabel: 'Four steps to get started',
    stepNumber: (n) => `Step ${n}`,
    lastStepLabel: 'Ready for Sunday',
    lastStepTitle: 'Print the service checklist',

    steps: {
      install: {
        short: 'Install the app',
        title: 'Install Koinonia',
        text: 'Free for Windows, macOS and Linux. It opens straight into Studio, with the King James Version and the Vietnamese 1925 Bible included.',
        cta: 'Go to downloads'
      },
      bibles: {
        short: 'Add a Bible',
        title: 'Add a Bible in your language',
        text: 'Verse numbers are aligned across translations, so two or three languages on screen together always show the same verse.',
        cta: 'Choose a translation'
      },
      songs: {
        short: 'Run a sample song',
        title: 'Try a song with a run script',
        text: 'Download a sample song, open it in Studio and press Run. The slides follow the right verse and chorus on their own.',
        cta: 'See sample songs'
      },
      videos: {
        short: 'Learn to operate',
        title: 'Run a service yourself',
        text: 'Nine short videos, from the first launch to changing slides from a phone.',
        cta: 'See the lessons'
      }
    }
  },

  songs: {
    coverAlt: (title) => `Cover slide: ${title}`,
    items: {
      'amazing-grace': {
        title: 'Amazing Grace',
        learn: 'Runs verse by verse. A good one to open first.'
      },
      'blessed-assurance': {
        title: 'Blessed Assurance',
        learn: 'The chorus is written once and comes back after every verse.'
      },
      'silent-night': {
        title: 'Silent Night',
        learn: 'Lyrics change with the music file, with nobody pressing Next.'
      },
      'song-list': {
        title: 'Song list',
        learn: 'Click a song title to run it, then it returns to the list.'
      }
    },
    howTitle: 'Open it in Koinonia',
    howStepsHtml: [
      'Open your project in Studio, click <b>Add content</b> and choose the <b>Group package</b> tab.',
      'Choose the <code>.kgroup</code> file you downloaded and click <b>Import</b>. The song is added at the end of the project.',
      'Open the <b>Controller</b> window, pick the song in the Script bar and click <b>Run</b>.'
    ],
    howNoteHtml: (link) =>
      `Found one you like? Edit the lyrics, change the pictures and save it for your own church. To build one from scratch, see <a href="${link('/guide/group-playback')}">Group run scripts</a>.`
  },

  lessons: {
    watch: (title) => `Watch the video: ${title}`,
    read: 'Read the guide',
    download: (size) => `Download video · ${size}`,
    captions: 'Captions',
    versionNote: (video, current) =>
      `Recorded in Koinonia ${video}. Version ${current} on the download page has an older interface, so some buttons in the videos are missing or have other names.`,
    items: {
      meet: {
        title: 'Meet Koinonia',
        text: 'The three workspaces, Show control, basic settings and keyboard shortcuts.'
      },
      'five-steps': {
        title: 'First five steps',
        text: 'Create a session, choose a display, add content, show it and finish.'
      },
      'bible-slides': {
        title: 'Bible verses on slides',
        text: 'Find verses, select them, create slides and choose how they look.'
      },
      songs: {
        title: 'Songs',
        text: 'Paste lyrics, set the singing order, save to the Song Library and print a chord sheet.'
      },
      'show-control': {
        title: 'Running the show',
        text: 'Prepare before the service, change slides, turn on overlays and blank the screen.'
      },
      outputs: {
        title: 'Multiple outputs',
        text: 'Give each screen its own content and its own Bible translation.'
      },
      design: {
        title: 'Design',
        text: "Create your church's own layouts and themes, then apply them to slides."
      },
      notes: {
        title: 'Notebooks and live notes',
        text: 'Prepare a sermon ahead of time, or take notes on screen as you go.'
      },
      phones: {
        title: 'Phones',
        text: 'Change slides, read chords and take notes from a phone on the same Wi-Fi.'
      }
    }
  },

  bibles: {
    filterLabel: 'Filter by language',
    all: 'All',
    wait: 'The packs are going through a final check and will be available to download right here.',
    full: 'All 66 books',
    newTestament: 'New Testament only',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.en',
    bundled: 'Included with the app',
    printNumbering: 'Verse numbers as in print',
    notes: {
      POV1895: 'Koinonia 3.1.0 does not support right-to-left text on slides yet.'
    },
    howTitle: 'Import into Koinonia',
    howStepsHtml: [
      'Unzip the pack you downloaded. Inside are an <code>.xml</code> file and a <code>.books.json</code> file.',
      'Go to <b>Settings → Bible</b>, click <b>Import translation…</b> and choose the <code>.xml</code> file.',
      'Under book names, choose <b>Use a JSON file</b>, pick the <code>.books.json</code> file, then import.'
    ],
    howNoteHtml: (link) =>
      `The packs have been compared with public text sources, but not verse by verse with a printed Bible. Read through a few familiar passages before you present. This page only lists translations that are in the public domain or openly licensed. If your church has the right to use another one, import it yourself <a href="${link('/guide/bible-data')}">the same way</a>.`
  }
}
