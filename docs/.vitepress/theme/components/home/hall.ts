/**
 * Vẽ hội trường bằng SVG theo đúng khung đang có, nên khổ dọc và khổ ngang mỗi
 * khổ một bố cục riêng thay vì cắt xén một bức tranh. Chỉ có hình, không có chữ.
 *
 * Màu trong tranh là màu ban ngày. HomeExperience.vue đổi giờ trong phòng bằng
 * ba lớp: `.hall-shade` (bóng phủ), `.hall-sun` (nắng), `.hall-glow` (ánh màn chiếu).
 */
type Point = [number, number]
export interface Box { x: number; y: number; w: number }
export interface Hall { svg: string; narrow: boolean; main: Box; left: Box; right: Box }

const HAIR = ['#2b1a16', '#4a2a1c', '#1d1418', '#6e4526', '#d8d0c6', '#241a24', '#8a5a30', '#2b1a16']
const CLOTH = ['#e4572e', '#2f6f8f', '#f2b134', '#f4efe6', '#6a3d8f', '#2f8f6b', '#d9486e', '#3b4a8c', '#f2d6c0']
const SKIN = ['#e8b48c', '#c98a5f', '#f0c6a2', '#8d5a3b', '#d9a074']

export function drawHall(W: number, H: number): Hall {
  // Khổ dọc (điện thoại, máy tính bảng dựng đứng): hai TV nằm dưới màn chính.
  const narrow = W < 760 || H > W
  let svg = ''
  const n = (v: number) => v.toFixed(1)
  const shape = (d: string, fill: string, more = '') => { svg += `<path d="${d}" fill="${fill}" ${more}/>` }
  const poly = (fill: string, points: Point[], more = '') =>
    shape(`M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`, fill, more)

  /* ---------- Phòng ---------- */
  const x1 = W * (narrow ? 0.05 : 0.235)
  const x2 = W - x1
  const y1 = H * (narrow ? 0.04 : 0.05)
  const y2 = H * (narrow ? 0.63 : 0.62)

  poly('#b06f45', [[0, 0], [W, 0], [x2, y1], [x1, y1]])
  for (let i = 0; i < 6; i++) {
    const near = 1 - (i / 6) ** 2
    const [x, y, h] = [x1 * near, y1 * near, H * 0.012 * (1 + i / 6)]
    poly('#7d4529', [[x, y], [W - x, y], [W - x - 3, y - h], [x + 3, y - h]])
  }
  poly('#f6dcb6', [[x1, y1], [x2, y1], [x2, y2], [x1, y2]])
  poly('#d9a679', [[x1, y2 - H * 0.07], [x2, y2 - H * 0.07], [x2, y2], [x1, y2]])
  poly('#e5b685', [[0, 0], [x1, y1], [x1, y2], [0, H]])
  poly('#eec597', [[W, 0], [x2, y1], [x2, y2], [W, H]])
  poly('#a9653f', [[0, H], [x1, y2], [x2, y2], [W, H]])

  /* ---------- Cửa sổ vòm trên hai tường bên ---------- */
  if (!narrow) {
    for (const side of [1, -1]) {
      for (const [from, to] of [[0, 0.09], [0.9, 0.985]]) {
        const x = (t: number) => (side > 0 ? x1 * t : W - x1 * t)
        const top = (t: number) => y1 * t + H * 0.06
        const bottom = (t: number) => H * 0.98 + (y2 - H * 0.98) * t - H * 0.27 * (1 - t * 0.45)
        const mid = (from + to) / 2
        shape(
          `M${n(x(from))} ${n(bottom(from))}V${n(top(from) + H * 0.09)}Q${n(x(mid))} ${n(top(mid) - H * 0.05)} ${n(x(to))} ${n(top(to) + H * 0.07)}V${n(bottom(to))}Z`,
          '#fff4cf', 'stroke="#9b5a36" stroke-width="4"'
        )
        shape(`M${n(x(mid))} ${n(top(mid) + 4)}V${n(bottom(mid))}`, 'none', 'stroke="#9b5a36" stroke-width="3"')
      }
    }
  }

  /* ---------- Màn chính và hai TV (chữ nằm ở HTML, đây chỉ tính chỗ) ---------- */
  const mw = narrow ? Math.min(W * 0.8, H * 0.5) : Math.min(x2 - x1 - W * 0.05, (y2 - y1) * 0.76 * 16 / 9)
  const mh = mw * 9 / 16
  const mt = narrow ? H * 0.055 : y1 + H * 0.06
  const tw = narrow ? Math.min(W * 0.385, mw * 0.485) : W * 0.185
  const main = { x: (W - mw) / 2, y: mt, w: mw }
  const left = narrow ? { x: main.x, y: mt + mh + H * 0.025, w: tw } : { x: W * 0.03, y: H * 0.15, w: tw }
  const right = { x: W - left.x - tw, y: left.y, w: tw }

  if (!narrow) {
    const s = H * 0.024
    const [x, y] = [W / 2, y1 + H * 0.008]
    shape(`M${n(x - 1.6)} ${n(y)}h3.2v${n(s * 1.6)}h-3.2zM${n(x - s / 2)} ${n(y + s * 0.42)}h${n(s)}v3.2h-${n(s)}z`, '#7d4529')
  }

  /* ---------- Bục giảng ---------- */
  const sy = y2 - H * 0.012
  const [sl, sr] = [x1 + W * (narrow ? 0.12 : 0.07), x2 - W * (narrow ? 0.12 : 0.07)]
  const lip = W * 0.03
  poly('#c9824f', [[sl, sy], [sr, sy], [sr + lip, sy + H * 0.035], [sl - lip, sy + H * 0.035]])
  poly('#7a3f2a', [[sl - lip, sy + H * 0.035], [sr + lip, sy + H * 0.035], [sr + lip, sy + H * 0.06], [sl - lip, sy + H * 0.06]])
  const l = H * 0.05
  const c = W / 2
  poly('#8a4a2e', [[c - l * 0.6, sy - H * 0.075], [c + l * 0.6, sy - H * 0.075], [c + l * 0.42, sy + H * 0.02], [c - l * 0.42, sy + H * 0.02]])
  poly('#5e2f20', [[c - l * 0.72, sy - H * 0.085], [c + l * 0.72, sy - H * 0.085], [c + l * 0.6, sy - H * 0.07], [c - l * 0.6, sy - H * 0.07]])

  for (const side of [-1, 1]) {
    const x = c + side * (x2 - x1) * (narrow ? 0.3 : 0.27)
    const h = H * 0.1
    for (let i = -3; i < 4; i++) {
      shape(
        `M${n(x)} ${n(sy + H * 0.01)}Q${n(x + i * h * 0.13)} ${n(sy - h * 0.7)} ${n(x + i * h * 0.24)} ${n(sy - h * (1 - Math.abs(i) * 0.16))}Q${n(x + i * h * 0.05)} ${n(sy - h * 0.4)} ${n(x)} ${n(sy + H * 0.01)}`,
        i % 2 ? '#3f7d58' : '#2c6147'
      )
    }
    poly('#f3ead9', [[x - h * 0.17, sy - h * 0.06], [x + h * 0.17, sy - h * 0.06], [x + h * 0.12, sy + H * 0.02], [x - h * 0.12, sy + H * 0.02]])
  }

  /* ---------- Hội chúng: hạt giống cố định nên lần nào vẽ cũng như nhau ---------- */
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const pick = (list: string[]) => list[Math.floor(random() * list.length)]

  const person = (x: number, y: number, s: number) => {
    const [hair, cloth, skin] = [pick(HAIR), pick(CLOTH), pick(SKIN)]
    const style = Math.floor(random() * 5)
    if (random() < 0.36) {
      const o = random() < 0.5 ? -1 : 1
      svg += `<g class="hall-arm"><path d="M${n(x + o * s * 0.62)} ${n(y + s * 0.9)}Q${n(x + o * s * 1.05)} ${n(y)} ${n(x + o * s * 0.8)} ${n(y - s * 1.05)}" fill="none" stroke="${cloth}" stroke-width="${n(s * 0.32)}" stroke-linecap="round"/><circle cx="${n(x + o * s * 0.78)}" cy="${n(y - s * 1.2)}" r="${n(s * 0.2)}" fill="${skin}"/></g>`
    }
    shape(`M${n(x - s * 0.95)} ${n(y + s * 2)}Q${n(x - s * 0.95)} ${n(y + s * 0.62)} ${n(x - s * 0.28)} ${n(y + s * 0.52)}H${n(x + s * 0.28)}Q${n(x + s * 0.95)} ${n(y + s * 0.62)} ${n(x + s * 0.95)} ${n(y + s * 2)}Z`, cloth)
    shape(`M${n(x - s * 0.2)} ${n(y + s * 0.2)}h${n(s * 0.4)}v${n(s * 0.45)}h-${n(s * 0.4)}z`, skin)
    svg += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(s * 0.47)}" ry="${n(s * 0.54)}" fill="${hair}"/>`
    if (style === 1) {
      shape(`M${n(x - s * 0.5)} ${n(y)}Q${n(x - s * 0.62)} ${n(y + s * 0.95)} ${n(x - s * 0.4)} ${n(y + s * 1.05)}Q${n(x)} ${n(y + s * 1.18)} ${n(x + s * 0.4)} ${n(y + s * 1.05)}Q${n(x + s * 0.62)} ${n(y + s * 0.95)} ${n(x + s * 0.5)} ${n(y)}Z`, hair)
    } else if (style === 2) {
      svg += `<circle cx="${n(x)}" cy="${n(y - s * 0.52)}" r="${n(s * 0.24)}" fill="${hair}"/>`
    } else if (style > 2) {
      for (const o of [-1, 1]) svg += `<ellipse cx="${n(x + o * s * 0.48)}" cy="${n(y + s * 0.06)}" rx="${n(s * 0.08)}" ry="${n(s * 0.13)}" fill="${skin}"/>`
    }
  }

  const rows = 5
  for (let r = 0; r < rows; r++) {
    const near = r / (rows - 1)
    const y = H * (0.735 + ((narrow ? 0.98 : 1) - 0.735) * near ** 1.15)
    const s = H * (0.036 + 0.056 * near) * (narrow ? 0.92 : 1.05)
    const gap = s * 2.15
    const aisle = s * (narrow ? 1 : 1.5)
    for (let x = -gap * random(); x < W + gap; x += gap * (0.9 + random() * 0.28)) {
      if (Math.abs(x - c) < aisle || random() < 0.12) continue
      const child = random() < 0.13 ? 0.78 : 1
      person(x, y + s * (1 - child) * 0.8, s * child)
    }
    const top = y + s * 1.02
    for (const [from, to] of [[-9, c - aisle * 0.75], [c + aisle * 0.75, W + 9]]) {
      poly(r % 2 ? '#7b4029' : '#874a2f', [[from, top], [to, top], [to, top + s], [from, top + s]])
      poly('#a8643f', [[from, top], [to, top], [to, top + s * 0.16], [from, top + s * 0.16]])
    }
  }

  /* ---------- Bóng, nắng, ánh màn chiếu ---------- */
  svg += `<rect class="hall-shade" width="${W}" height="${H}"/>
<defs><linearGradient id="hall-sun" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6d5"/><stop offset="1" stop-color="#fff6d5" stop-opacity="0"/></linearGradient><linearGradient id="hall-glow" x1="0" y1="0" x2="0" y2="1"><stop class="hall-tint" stop-opacity=".9"/><stop class="hall-tint" offset="1" stop-opacity="0"/></linearGradient></defs>`
  // [mép tường, trên, dưới, bề rộng trên sàn, đáy], theo phần của khung
  const beams = narrow
    ? [[-0.02, 0.08, 0.3, 0.12, 0.62], [-0.02, 0.3, 0.4, 0.22, 0.8]]
    : [[0.02, 0.3, 0.5, 0.18, 1], [0.2, 0.22, 0.5, 0.12, 1]]
  for (const side of [1, -1]) {
    for (const [u, t, b, w, e] of beams) {
      const x = (v: number) => (side > 0 ? W * v : W - W * v)
      poly('url(#hall-sun)', [[x(u), H * t], [x(u + 0.02), H * b], [x(u + 0.3 + w), H * e], [x(u + 0.3), H * e]], 'class="hall-sun"')
    }
  }
  poly('url(#hall-glow)', [[main.x, mt + mh], [main.x + mw, mt + mh], [W * 1.04, H], [-W * 0.04, H]], 'class="hall-glow"')

  return { svg, narrow, main, left, right }
}
