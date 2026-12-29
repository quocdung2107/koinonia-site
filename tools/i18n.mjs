/**
 * Theo dõi bản dịch của các trang Markdown. Hướng dẫn: HUONG-DAN-DICH.md.
 *
 *   npm run i18n                          xem trang nào thiếu, trang nào đã cũ
 *   npm run i18n:stamp -- en/faq.md       báo là en/faq.md đã khớp bản gốc
 *
 * Mỗi trang dịch ghi mã băm của bản gốc trong frontmatter (`sourceHash`). Bản
 * gốc đổi một chữ là mã khác đi, nên biết ngay trang dịch nào cần xem lại.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const read = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
const hash = (file) => createHash('sha256').update(read(file).trim()).digest('hex').slice(0, 10)
const FRONTMATTER = /^---\n([\s\S]*?)\n---/
const stampOf = (text) => /^sourceHash:\s*["']?(\w+)/m.exec(FRONTMATTER.exec(text)?.[1] ?? '')?.[1]

function markdownIn(dir, base = '') {
  return readdirSync(join(dir, base), { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || e.name === 'public') return []
    const path = base ? `${base}/${e.name}` : e.name
    return e.isDirectory() ? markdownIn(dir, path) : e.name.endsWith('.md') ? [path] : []
  })
}

/** Thư mục ngôn ngữ là thư mục con của docs/ có trang mang `sourceHash`. */
function languageDirs(docs) {
  return readdirSync(docs, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'public')
    .map((e) => e.name)
    .filter((d) => markdownIn(join(docs, d)).some((f) => stampOf(read(join(docs, d, f)))))
}

export function translationStatus(docs, language, known = languageDirs(docs)) {
  const languages = new Set(known)
  const sources = markdownIn(docs).filter((f) => !languages.has(f.split('/')[0]))
  const dir = join(docs, language)
  const translated = existsSync(dir) ? markdownIn(dir) : []

  const missing = sources.filter((f) => !translated.includes(f))
  const orphan = translated.filter((f) => !sources.includes(f))
  const stale = translated.filter((f) => !orphan.includes(f) && stampOf(read(join(dir, f))) !== hash(join(docs, f)))

  // VitePress báo link tới trang không có, nhưng không báo link tới mục (#...) không có.
  const anchors = translated.flatMap((f) =>
    [...read(join(dir, f)).matchAll(/\]\(\/([^)#\s]*)#([^)\s]+)\)/g)]
      .filter(([, page, id]) => {
        const target = join(dir, `${page || 'index'}.md`)
        return existsSync(target) && !read(target).includes(`{#${id}}`)
      })
      .map(([, page, id]) => `${f}: /${page}#${id}`)
  )
  return { total: sources.length, missing, stale, orphan, anchors }
}

/**
 * @param {string} language
 * @param {ReturnType<typeof translationStatus> & { messages?: string[] }} status
 */
export function printStatus(language, { total, missing, stale, orphan, anchors, messages = [] }) {
  const sections = [
    ['chưa dịch, đang mở bản dự phòng', missing],
    ['bản gốc đã đổi sau khi dịch, cần xem lại', stale],
    ['không còn bản gốc tương ứng', orphan],
    ['link tới mục không có, thêm {#ten-muc} vào tiêu đề đích', anchors],
    ['câu trong i18n/*.ts chưa dịch', messages]
  ].filter(([, list]) => list.length)

  console.log(`\n[${language}] ${total - missing.length}/${total} trang đã dịch${sections.length ? '' : ', tất cả khớp bản gốc'}`)
  for (const [title, list] of sections) {
    console.log(`  ${list.length} ${title}:`)
    for (const line of list) console.log(`    - ${line}`)
    // Hiện thành cảnh báo màu vàng trên trang GitHub Actions, không làm hỏng build.
    if (process.env.GITHUB_ACTIONS) console.log(`::warning title=Bản dịch ${language}::${list.length} ${title}: ${list.join(', ')}`)
  }
}

function stamp(docs, file) {
  const path = file.replace(/^(\.\/)?docs\//, '')
  const source = join(docs, path.split('/').slice(1).join('/'))
  if (!existsSync(source)) throw new Error(`Không thấy bản gốc của ${path}`)

  const text = read(join(docs, path))
  const line = `sourceHash: "${hash(source)}"`
  const front = FRONTMATTER.exec(text)
  const body = !front
    ? `---\n${line}\n---\n\n${text}`
    : stampOf(text)
      ? text.replace(/^sourceHash:.*$/m, line)
      : text.replace(FRONTMATTER, `---\n${front[1]}\n${line}\n---`)
  writeFileSync(join(docs, path), body)
  console.log(`Đã ghi ${line} vào docs/${path}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const docs = join(process.cwd(), 'docs')
  const [command, ...files] = process.argv.slice(2)
  if (command === 'stamp') files.forEach((f) => stamp(docs, f))
  else languageDirs(docs).forEach((l) => printStatus(l, translationStatus(docs, l)))
}
