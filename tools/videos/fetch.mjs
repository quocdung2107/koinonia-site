/**
 * Tải các video hướng dẫn từ GitHub Releases vào docs/public/videos.
 *
 *   npm run videos
 *
 * Video không nằm trong git vì mỗi lần dựng lại sẽ làm repo phình thêm vài trăm
 * MB. Danh sách file, tên bản phát hành và mã kiểm tra nằm ở
 * docs/.vitepress/data/videos.json. File đã có và đúng mã thì không tải lại.
 * GitHub Actions chạy lệnh này trước khi dựng site. Thiếu hoặc sai một file là
 * dừng, site đang chạy giữ nguyên.
 */
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const root = new URL('../../', import.meta.url)
const { release, videos } = JSON.parse(await readFile(new URL('docs/.vitepress/data/videos.json', root), 'utf8'))
const from = `https://github.com/quocdung2107/koinonia-site/releases/download/${release}/`
const to = new URL('docs/public/videos/', root)
const sha256 = (data) => createHash('sha256').update(data).digest('hex')

async function download(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return Buffer.from(await res.arrayBuffer())
    } catch (err) {
      if (attempt === 3) throw new Error(`Không tải được ${url}: ${err.message}`)
      await new Promise((r) => setTimeout(r, attempt * 2000))
    }
  }
}

await mkdir(to, { recursive: true })
const files = videos.flatMap((v) => Object.values(v.files))
let fetched = 0

for (const f of files) {
  const path = new URL(f.file, to)
  const have = await readFile(path).catch(() => null)
  if (have && sha256(have) === f.sha256) continue
  const data = await download(from + f.file)
  if (sha256(data) !== f.sha256) throw new Error(`${f.file} khác bản ghi trong videos.json`)
  await writeFile(path, data)
  fetched++
}
console.log(`Video hướng dẫn: ${files.length} file, tải mới ${fetched}.`)
