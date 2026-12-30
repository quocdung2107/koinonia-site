/**
 * Dữ liệu của buổi nhóm mẫu trên trang chủ (HomeExperience.vue).
 *
 * Câu Kinh Thánh lấy nguyên văn từ bản đã xuất bản, KHÔNG tự dịch:
 *   vi  Tiếng Việt 1925      en  King James 1769    ko  개역한글 1961
 *   es  Reina-Valera 1909    zh  和合本 1919
 * Thêm một thứ tiếng cho hai TV: thêm mã vào `tvLanguages`, điền đủ bốn đoạn
 * ở `lines`, rồi thêm tên tiếng đó vào `home.tongues` trong i18n/.
 */
export type Tongue = 'vi' | 'en' | 'ko' | 'es' | 'zh'
export type Scene = 'dusk' | 'light' | 'night' | 'word' | 'day'
export type ScreenId = 'main' | 'left' | 'right' | 'band'
/** Việc một màn phụ làm, đúng theo Luồng màn hình trong app. */
export type FlowAction = 'show' | 'mirror' | 'hold'

export const tvLanguages: { code: Tongue; name: string }[] = [
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'en', name: 'English' },
  { code: 'ko', name: '한국어' },
  { code: 'es', name: 'Español' },
  { code: 'zh', name: '中文' }
]

type Line = [text: string, reference: string]

export const lines: Record<'welcome' | 'genesis' | 'john' | 'goodbye', Record<Tongue, Line>> = {
  welcome: {
    vi: ['Một máy tính lo hết màn hình trong nhà thờ', 'Koinonia'],
    en: ['One computer runs every screen in your church', 'Koinonia'],
    ko: ['컴퓨터 한 대로 교회의 모든 화면을', 'Koinonia'],
    es: ['Una computadora para todas las pantallas de la iglesia', 'Koinonia'],
    zh: ['一台電腦，帶動教會每一個螢幕', 'Koinonia']
  },
  genesis: {
    vi: ['Đức Chúa Trời phán rằng: Phải có sự sáng; thì có sự sáng.', 'Sáng Thế Ký 1:3'],
    en: ['And God said, Let there be light: and there was light.', 'Genesis 1:3'],
    ko: ['하나님이 가라사대 빛이 있으라 하시매 빛이 있었고', '창세기 1:3'],
    es: ['Y dijo Dios: Sea la luz: y fué la luz.', 'Génesis 1:3'],
    zh: ['神說，要有光，就有了光。', '創世記 1:3']
  },
  john: {
    vi: ['Ban đầu có Ngôi Lời, Ngôi Lời ở cùng Đức Chúa Trời, và Ngôi Lời là Đức Chúa Trời.', 'Giăng 1:1'],
    en: ['In the beginning was the Word, and the Word was with God, and the Word was God.', 'John 1:1'],
    ko: ['태초에 말씀이 계시니라 이 말씀이 하나님과 함께 계셨으니 이 말씀은 곧 하나님이시니라', '요한복음 1:1'],
    es: ['En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.', 'Juan 1:1'],
    zh: ['太初有道，道與神同在，道就是神。', '約翰福音 1:1']
  },
  goodbye: {
    vi: ['Hẹn gặp lại Chúa Nhật tuần sau', 'Koinonia'],
    en: ['See you next Sunday', 'Koinonia'],
    ko: ['다음 주일에 만나요', 'Koinonia'],
    es: ['Nos vemos el próximo domingo', 'Koinonia'],
    zh: ['下主日再見', 'Koinonia']
  }
}

/** John Newton, 1779, đã hết bản quyền. */
export const song = {
  now: 'Amazing grace! how sweet the sound,\nThat saved a wretch like me!',
  next: 'I once was lost, but now am found,\nWas blind, but now I see.',
  author: 'John Newton',
  sample: `[Verse 1]
Amazing grace! how sweet the sound,
That saved a wretch like me!

I once was lost, but now am found,
Was blind, but now I see.

[Verse 2]
'Twas grace that taught my heart to fear,
And grace my fears relieved;`
}

export interface Step {
  id: 'welcome' | 'genesis' | 'song' | 'john' | 'goodbye'
  scene: Scene
  /** Nền của màn ban hát khi khác màn chính. */
  bandScene: Scene
  flow: { left: FlowAction; right: FlowAction; band: FlowAction }
  /** Ánh sáng hội trường: màu phủ, độ phủ, độ rõ của vệt nắng và của ánh màn chiếu. */
  room: { shade: string; dark: number; sun: number; glow: number; tint: string; sing?: boolean }
}

export const steps: Step[] = [
  {
    id: 'welcome', scene: 'dusk', bandScene: 'dusk',
    flow: { left: 'show', right: 'show', band: 'show' },
    room: { shade: '#1a0833', dark: 0.7, sun: 0, glow: 0.3, tint: '#ff8f86' }
  },
  {
    id: 'genesis', scene: 'light', bandScene: 'dusk',
    flow: { left: 'show', right: 'show', band: 'hold' },
    room: { shade: '#ffb347', dark: 0, sun: 0.62, glow: 0, tint: '#ffd98a' }
  },
  {
    id: 'song', scene: 'night', bandScene: 'night',
    flow: { left: 'mirror', right: 'mirror', band: 'show' },
    room: { shade: '#04234d', dark: 0.62, sun: 0, glow: 0.42, tint: '#7fd6ea', sing: true }
  },
  {
    id: 'john', scene: 'word', bandScene: 'night',
    flow: { left: 'show', right: 'show', band: 'hold' },
    room: { shade: '#2c0b3f', dark: 0.42, sun: 0.08, glow: 0.27, tint: '#ff9ab0' }
  },
  {
    id: 'goodbye', scene: 'day', bandScene: 'day',
    flow: { left: 'show', right: 'show', band: 'show' },
    room: { shade: '#ffffff', dark: 0, sun: 0.4, glow: 0, tint: '#ffffff' }
  }
]

/** Mười hai câu để thử ô tìm kiếm. Chỉ có ở hai ngôn ngữ mà app mang sẵn bản dịch. */
export const searchVerses: Partial<Record<Tongue, Line[]>> = {
  vi: [
    ['Vì Đức Chúa Trời yêu thương thế gian, đến nỗi đã ban Con một của Ngài, hầu cho hễ ai tin Con ấy không bị hư mất mà được sự sống đời đời.', 'Giăng 3:16'],
    ['Đức Giê-hô-va là Đấng chăn giữ tôi; tôi sẽ chẳng thiếu thốn gì.', 'Thi Thiên 23:1'],
    ['Lời Chúa là ngọn đèn cho chân tôi, Ánh sáng cho đường lối tôi.', 'Thi Thiên 119:105'],
    ['Kìa, anh em ăn ở hòa thuận nhau Thật tốt đẹp thay!', 'Thi Thiên 133:1'],
    ['Hãy hết lòng tin cậy Đức Giê-hô-va, Chớ nương cậy nơi sự thông sáng của con;', 'Châm Ngôn 3:5'],
    ['Đức Chúa Trời phán rằng: Phải có sự sáng; thì có sự sáng.', 'Sáng Thế Ký 1:3'],
    ['Hỡi những kẻ mệt mỏi và gánh nặng, hãy đến cùng ta, ta sẽ cho các ngươi được yên nghỉ.', 'Ma-thi-ơ 11:28'],
    ['Ban đầu có Ngôi Lời, Ngôi Lời ở cùng Đức Chúa Trời, và Ngôi Lời là Đức Chúa Trời.', 'Giăng 1:1'],
    ['Đức Chúa Jêsus lại cất tiếng phán cùng chúng rằng: Ta là sự sáng của thế gian; người nào theo ta, chẳng đi trong nơi tối tăm, nhưng có ánh sáng của sự sống.', 'Giăng 8:12'],
    ['Nên bây giờ còn có ba điều nầy: Đức tin, sự trông cậy, tình yêu thương; nhưng điều trọng hơn trong ba điều đó là tình yêu thương.', 'I Cô-rinh-tô 13:13'],
    ['Tôi làm được mọi sự nhờ Đấng ban thêm sức cho tôi.', 'Phi-líp 4:13'],
    ['Ai chẳng yêu, thì không biết Đức Chúa Trời; vì Đức Chúa Trời là sự yêu thương.', 'I Giăng 4:8']
  ],
  en: [
    ['For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.', 'John 3:16'],
    ['The LORD is my shepherd; I shall not want.', 'Psalm 23:1'],
    ['Thy word is a lamp unto my feet, and a light unto my path.', 'Psalm 119:105'],
    ['Behold, how good and how pleasant it is for brethren to dwell together in unity!', 'Psalm 133:1'],
    ['Trust in the LORD with all thine heart; and lean not unto thine own understanding.', 'Proverbs 3:5'],
    ['And God said, Let there be light: and there was light.', 'Genesis 1:3'],
    ['Come unto me, all ye that labour and are heavy laden, and I will give you rest.', 'Matthew 11:28'],
    ['In the beginning was the Word, and the Word was with God, and the Word was God.', 'John 1:1'],
    ['Then spake Jesus again unto them, saying, I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.', 'John 8:12'],
    ['And now abideth faith, hope, charity, these three; but the greatest of these is charity.', '1 Corinthians 13:13'],
    ['I can do all things through Christ which strengtheneth me.', 'Philippians 4:13'],
    ['He that loveth not knoweth not God; for God is love.', '1 John 4:8']
  ]
}

/** Bỏ dấu và chữ "đ" để so chữ, giống ô tìm kiếm trong app. */
export const fold = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()

/** Chia lời bài hát theo dòng trống, bỏ dòng nhãn như [Điệp khúc] hay "ĐK:". */
export function splitSong(text: string): string[] {
  return text
    .replace(/\r/g, '')
    .split(/\n[ \t]*\n+/)
    .map((block) =>
      block
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && !/^\[[^\]]*\]$/.test(l) && !/^[\p{L}\d ]{1,24}:$/u.test(l))
        .join('\n')
    )
    .filter(Boolean)
}
