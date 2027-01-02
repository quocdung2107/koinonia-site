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
    gettingStarted: 'Install & get started',
    appMap: 'Interface overview',

    bible: 'Bible & lesson prep',
    reader: 'Reading the Bible',
    search: 'Search',
    notes: 'Notes & Topics',
    notebook: 'Study notebook',
    bibleData: 'Bible translations',

    slidesGroup: 'Building slides',
    projects: 'Sessions',
    studio: 'Studio',
    content: 'Adding content',
    songs: 'Songs',
    design: 'Design',
    slides: 'Layers & Format',
    animation: 'Animations & Transitions',
    backgrounds: 'Animated backgrounds',
    groups: 'Groups & Group Locks',
    modelLibrary: 'Saved slides',

    presenting: 'Presenting',
    outputs: 'Outputs & Screen Flow',
    controller: 'Show control',
    liveNotes: 'Live notes',
    overlays: 'Overlays',
    groupPlayback: 'Group run scripts',
    remote: 'Phones',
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
    tongues: { vi: 'Vietnamese', en: 'English', ko: 'Korean', es: 'Spanish', zh: 'Chinese' },

    hall: {
      label: 'A church hall during the service',
      next: 'Next',
      prev: 'Back',
      again: 'Start over',
      band: 'Band screen',
      left: 'Language on the left TV',
      right: 'Language on the right TV',
      prepare: 'Coming up: Amazing Grace',
      thanks: 'Thank you, band!',
      nextLine: 'Next line',
      welcome: 'Take a seat at the computer. Press Next to start the service.',
      genesis: (main, left, right) =>
        left === right
          ? `${main} in the middle, ${left} on both TVs. You pressed the button once.`
          : `${main} in the middle, ${left} and ${right} on the TVs. You pressed the button once.`,
      song: 'Time to sing. The TVs match the main screen, and the band sees the next line early.',
      john: 'Now the sermon. The church reads the verse while the band screen keeps the last song.',
      goodbye: 'That’s the service. Press Next to see how Koinonia helps during the week.'
    },

    about: {
      title: 'Koinonia is presentation software for churches',
      text: 'Read and search the Bible, make your slides, and put them on a projector or TV, all in one place. You don’t need one program to find verses, another to make slides and a third to show them.',
      facts: [
        'Free for individuals and churches',
        'Works without the Internet',
        'Runs on Windows, macOS and Linux',
        'Comes with the King James Bible and the Vietnamese Bible of 1925'
      ]
    },

    prepare: {
      title: 'During the week: songs, Scripture and the sermon',
      text: 'The first two boxes really work, so go ahead and type in them.',
      song: {
        title: 'Songs',
        text: 'Paste the lyrics with a blank line between sections. Koinonia recognizes verses and choruses and splits them into slides for you.',
        input: 'Song lyrics',
        hint: 'This box only splits at blank lines. In the app you can also set the song order, lines per slide, text size and background.',
        more: (n) => `and ${n} more`
      },
      bible: {
        title: 'Scripture',
        text: 'A few words are enough to find a verse. Pick it and it becomes a slide, reference included.',
        input: 'Find a Bible verse',
        sample: 'god love',
        none: 'This page only has twelve verses, and that one isn’t here. Try “light” or “shepherd”.',
        hint: 'This page has twelve verses to try. The app has the whole Bible.'
      },
      sermon: {
        title: 'Sermons',
        text: 'Write your outline in the Study notebook, right beside the Bible. The verses you add go onto slides with their references.',
        input: 'Study notebook',
        lines: ['God so loved the world', 'He gave before we knew to ask', 'John 3:16'],
        hint: 'Changed the outline? Generate again and the slides are replaced where they were.'
      },
      pptx: 'Already have PowerPoint slides? Koinonia opens .pptx files so you can keep editing them.'
    },

    flow: {
      title: 'Every screen can show something different',
      text: 'This is the service from the top of the page. Each row is one press of Next. You decide at home what each screen will show, and on Sunday you just press the button. In Koinonia this is called Screen Flow.',
      columns: { main: 'Main', left: 'Left TV', right: 'Right TV', band: 'Band' },
      actions: { show: 'Other slide', mirror: 'Mirror', hold: 'Hold' },
      kinds: { welcome: 'Greeting', genesis: 'Scripture', song: 'Song', john: 'Scripture', goodbye: 'Greeting' },
      link: 'Read how to set up Screen Flow'
    },

    phone: {
      title: 'The pastor and the band can change slides from their phones',
      text: 'They scan a QR code and enter a PIN, with nothing to install. The person at the computer approves each phone and chooses what it can control.',
      roles: {
        pastor: { name: 'Pastor', text: 'Moves through the sermon slides. A slip of the thumb won’t jump to another part of the service.' },
        band: { name: 'Band', text: 'Controls the band’s own screen, and only during the songs.' },
        interpreter: { name: 'Interpreter', text: 'Watches the screen on their phone. The PIN is all they need.' }
      },
      first: 'First',
      last: 'Last',
      watch: 'View only, no buttons'
    },

    app: {
      title: 'And this is what the operator sees',
      text: 'The live slide is in the middle, with the previous and next slides on either side. If you spot a typo, fix it. The church only sees the change after you click Sync.',
      alt: 'The Koinonia Show control window with Amazing Grace on screen',
      caption: (version) => `The Show control window in Koinonia ${version}.`,
      videos: (n) => `Watch the ${n} tutorial videos`
    },

    more: {
      title: 'What else can it do?',
      items: [
        { image: '01-loi-theo-nhac', link: '/guide/group-playback#loi-theo-nhac', title: 'Lyrics that follow the singing', text: 'Words change color as they are sung, with the timing stored alongside your music.' },
        { image: '05-ghi-truc-tiep', link: '/guide/live-notes', title: 'Sermon notes, live on screen', text: 'Type a line, press Enter and everyone sees it. Type a reference and the verse appears.' },
        { image: '07-hop-am', link: '/guide/songs#trang-hop-am', title: 'Chord sheets for the band', text: 'Transpose, set a capo, print, or read them on a phone.' },
        { image: '04-bo-dung-san', link: '/guide/design', title: 'Pick a set and the slides look right', text: 'Thirteen ready-made sets for the church seasons and for ordinary Sundays.' }
      ]
    },

    faq: {
      title: 'Questions people often ask',
      items: {
        free: { q: 'Is it really free?', a: 'Yes, for individuals, churches and non-profit use. There are no ads and no paid plan.' },
        single: { q: 'We only have one projector. Will it work for us?', a: 'Yes, one projector is enough. If you get a TV later, add another screen in Settings.' },
        offline: { q: 'What if our church has no Internet?', a: 'You can still read, prepare and present. To use a phone as a remote, the phone and the computer need to share a Wi-Fi network, but that network doesn’t need Internet access.' },
        pptx: { q: 'Can we reuse our old PowerPoint slides?', a: 'Yes. Text, images, shapes and most animations are kept and can be edited. Video, audio, SmartArt and charts aren’t supported yet.' },
        pc: { q: 'How powerful does the computer need to be?', a: 'An ordinary office computer is fine for reading and showing slides. Animated backgrounds need more, and you can turn them off on a slower computer.' }
      },
      more: 'See more questions'
    },

    get: {
      title: 'Download it and try it before Sunday',
      text: (platform) => `Available for ${platform}. The download page tells you which file fits your computer.`,
      phone: 'Koinonia installs on a computer. Copy this link, send it to your computer and open it there to download.',
      download: (version) => `Download Koinonia ${version}`,
      copy: 'Copy the download link',
      copied: 'Link copied',
      guide: 'Read the setup guide'
    }
  },

  download: {
    released: (date) => `Released ${date}`,
    latest: 'Open the latest release',
    kinds: {
      msi: 'MSI installer (x64)',
      dmgArm: 'DMG for Apple silicon (M1 or later)',
      dmg: 'DMG for Intel chips',
      zip: 'ZIP archive (x64)',
      appimage: 'AppImage (x86_64)',
      deb: '.deb package (amd64)'
    },
    soon: (version) => `Version ${version} for macOS is on its way.`,
    older: (version) => `Get version ${version} for macOS`,
    nextStep: 'Next step: add a Bible in your language',
    nextStepReady: (n) => `${n} free translations to download and import into the app.`,
    nextStepSoon: (n) => `${n} free translations, available to download soon.`,
    nextStepLink: 'See the list'
  },

  community: {
    title: 'Songs churches share with one another',
    lead: 'Churches that use Koinonia add their songs here. Open one to read it, copy the words or download it. No account needed.',
    toSongs: 'Find a song',
    toGive: 'Lend a hand',
    newest: 'Recently shared songs',
    free: ['Could the first song be yours?', 'This screen is free', 'Saved for a song from your church'],

    songsTitle: 'The song list',
    guideLink: 'How to import and share songs',
    loading: 'Loading songs…',
    error: 'The songs could not be loaded. Check your Internet connection and try again.',
    retry: 'Reload',
    empty: 'No songs have been shared yet.',
    emptyLink: 'See how to share the first one',
    noMatch: 'No matching songs. Try fewer words; accents are optional.',
    search: 'Search by title, author or lyrics',
    find: 'Search',
    tooShort: 'Type at least two letters, then press Search.',
    mostViewed: 'Most viewed in the last 30 days',
    resultsFor: (words) => `Results for “${words}”`,
    pick: 'Choose a song to see its lyrics.',
    more: 'Show more',

    sharedBy: (church) => `Shared by ${church}`,
    loadingSong: 'Loading lyrics…',
    songError: 'This song could not be loaded.',
    chords: 'Chords',
    copy: 'Copy lyrics',
    copied: 'Copied',
    download: 'Download for Koinonia',
    fileName: 'song',
    fileNote: (version, since) => `Version ${version} cannot import song files yet. Until version ${since}, copy the lyrics and paste them into Bulk import.`,
    fileNoteLink: 'See how to import',
    notYet: (version, since) => `Available from Koinonia ${since}. Version ${version}, the current download, does not have this yet.`,
    report: 'Something wrong with this song, or shared without permission? Write to us',
    sections: { verse: 'Verse', chorus: 'Chorus', preChorus: 'Pre-chorus', bridge: 'Bridge', intro: 'Intro', ending: 'Ending', tag: 'Tag' },

    give: {
      title: 'What could you bring to Koinonia?',
      text: 'Koinonia is free. Songs, real stories from your services and people who know a language well are what make it better.',
      slides: { song: 'A song from your church', songNote: 'Sung by another church', feedback: '“Last Sunday I pressed Next and…”' },
      items: {
        song: {
          who: 'Your church has songs worth sharing',
          text: 'Share a song from your Collection in Koinonia and other churches will find it on this page. Only share songs your church has permission to share.',
          link: 'See how to share a song'
        },
        feedback: {
          who: 'You run the computer on Sunday and got stuck',
          text: 'Tell us what you were trying to do and what the screen showed. One real situation helps us fix the right thing.',
          link: 'Send feedback or report a problem'
        },
        interface: {
          who: 'Your church speaks another language',
          text: 'Koinonia exports a template for translating its interface, no coding needed. Import your translation and it works right away. This covers buttons and instructions only, never the Bible text.',
          link: 'See how to translate the interface'
        },
        website: {
          who: 'You speak Korean, Spanish or Chinese',
          text: 'The greetings in these three languages on our home page need a native reader. If a line sounds unnatural, tell us. You are also welcome to translate this website into your own language.',
          link: 'Write to us'
        }
      }
    },

    guide: {
      back: 'Community',
      title: 'Import songs, share songs',
      lead: 'You can bring a song into Koinonia from anywhere, as long as you can copy the words. If your church has songs to share, see the second part.',
      take: {
        title: 'Bring a song into Koinonia',
        text: 'Copy the lyrics from a website, a Word document, a message or this Community page, or type them yourself. There are three ways to bring them in.',
        ways: {
          bulk: {
            title: 'Bulk import',
            text: 'Works today with the version you can download. Paste the lyrics and Koinonia splits them into slides.',
            stepsHtml: [
              'Copy the lyrics from wherever you have them.',
              'In Koinonia, open a session, click <b>+ Add content</b>, then choose <b>Bulk import</b> and the <b>Song</b> type.',
              'Paste the lyrics with a blank line between sections. Koinonia recognises labels such as <b>Verse 1:</b> or <b>[Chorus]</b> at the start of a section. A section with no label counts as a verse.',
              'If a section repeats, fill in the <b>Singing order</b>, for example V1 C V2 C.',
              'Click <b>Preview…</b> to adjust first, or <b>Create Slides</b> to get your slides right away.'
            ]
          },
          file: {
            title: 'Import a file',
            text: 'Keeps the chords. Takes files downloaded from the Community page, and ChordPro, OpenLyrics or .txt files from elsewhere.',
            stepsHtml: [
              'Copy the song file to the computer that has Koinonia.',
              'Open the <b>Session library</b> in the top bar, choose <b>Collection</b> and click <b>Import files…</b>'
            ]
          },
          app: {
            title: 'Take a song another church shared',
            text: 'Right inside Koinonia, with chords, translations and arrangement intact. It goes into your Collection.',
            stepsHtml: [
              'Open the <b>Session library</b> in the top bar and choose <b>Shared songs</b>. If it is not there, switch to <b>Full</b> mode in Settings, General.',
              'Find the song and click <b>Copy to library</b>.'
            ]
          }
        },
        exampleText: 'The lyrics you paste',
        exampleSlides: 'The slides Koinonia makes',
        more: 'Read more about Bulk import'
      },
      share: {
        title: 'Share songs from your church',
        text: 'Each church registers and is approved once. After that you can share songs whenever you like. Anyone on the Internet can view and take a shared song.',
        stepsHtml: [
          'Open the <b>Session library</b>, choose <b>Collection</b> and click <b>Make public…</b> on your song. This needs <b>Full</b> mode, set in Settings, General.',
          'The first time, sign in with Google, register the name of your church and wait for approval.',
          'Fill in the author and source, look over what people will see, tick the box confirming that your church has the right to share the song, and make it public.'
        ],
        know: {
          rights: { q: 'Which songs can we share?', a: 'Songs your church wrote, songs the author has allowed you to share, and songs whose copyright has expired.' },
          seen: { q: 'What do other people see?', a: 'The lyrics, chords, author, source, and the name and place of your church. Never your email, notes, tags or slide settings.' },
          remove: { q: 'What if we change our mind?', a: 'Click “Remove from public” on that song whenever you like. Copies other people have already taken stay on their computers.' },
          report: { q: 'Is something wrong with a song?', a: 'If it names the wrong author, was shared without permission or is inappropriate, write to us from the Support page with the song title. In the app, click Report on that song.' }
        }
      },
      end: {
        title: 'Still stuck after following the steps?',
        text: 'Tell us which step you stopped at. A screenshot makes the problem much easier to find.',
        support: 'Write to us',
        songs: 'Back to the song list'
      }
    }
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
        text: 'Free for Windows, macOS and Linux. Open it and start building slides, with the King James Version and the Vietnamese 1925 Bible included.',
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
        text: 'Download a sample song, open it in Koinonia and press Run. The slides follow the right verse and chorus on their own.',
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
      'In <b>Studio</b>, click <b>Add content</b> and choose the <b>Group package</b> tab.',
      'Choose the <code>.kgroup</code> file you downloaded and click <b>Import</b>. The song is added at the end of the project.',
      'Click <b>Present</b>, pick the song under <b>Script</b> and click <b>Run</b>.'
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
      `Recorded in Koinonia ${video}. Version ${current} adds new features, so a few buttons have moved or been renamed since.`,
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
        text: 'Paste lyrics, set the singing order, save to the Collection and print a chord sheet.'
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
    notes: {},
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
