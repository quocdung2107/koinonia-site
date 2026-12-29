import { readdirSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { languages, parsePage, type PageMap } from './index'

/** Thư mục docs/, tính từ gốc repo (nơi chạy npm run dev / build). */
export const docsDir = join(process.cwd(), 'docs')

function* markdownFiles(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* markdownFiles(path)
    else if (entry.name.endsWith('.md')) yield relative(docsDir, path).split(sep).join('/')
  }
}

export function listPages(): PageMap {
  const pages: PageMap = Object.fromEntries(Object.keys(languages).map((k) => [k, []]))
  for (const file of markdownFiles(docsDir)) {
    const { key, route } = parsePage(file)
    pages[key].push(route)
  }
  return pages
}
