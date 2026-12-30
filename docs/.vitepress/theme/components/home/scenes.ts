import type { Scene } from '../../../data/home'

/** Nền slide vẽ bằng SVG nhỏ, không tải ảnh. */
const picture = (body: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 90' preserveAspectRatio='xMidYMid slice'>${body}</svg>`
  ).replace(/'/g, '%27')}")`

const sky = (top: string, bottom: string) =>
  `<linearGradient id='a' x1='0' y1='0' x2='0' y2='1'><stop stop-color='${top}'/><stop offset='1' stop-color='${bottom}'/></linearGradient><rect width='160' height='90' fill='url(#a)'/>`

const stars = Array.from({ length: 46 }, (_, i) =>
  `<circle cx='${((i * 37.7) % 160).toFixed(1)}' cy='${((i * i * 7.3) % 62).toFixed(1)}' r='${(0.25 + (i % 4) * 0.16).toFixed(2)}' fill='#fff' opacity='${(0.4 + (i % 3) * 0.25).toFixed(2)}'/>`
).join('')

const rays = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI + ((i + 0.1) * Math.PI) / 12.5
  const p = (r: number) => `${(80 + 190 * Math.cos(r)).toFixed(1)} ${(91 + 190 * Math.sin(r)).toFixed(1)}`
  return `<path d='M80 91L${p(a)}L${p(a + 0.11)}Z' fill='#fff' opacity='.13'/>`
}).join('')

export const backgrounds: Record<Scene, string> = {
  dusk: picture(`${sky('#4a1f77', '#c1436d')}<circle cx='80' cy='92' r='46' fill='#e8646a' opacity='.55'/><circle cx='80' cy='96' r='30' fill='#ff9a6b' opacity='.7'/><path d='M0 78Q40 62 82 75T160 68V90H0Z' fill='#2a1145'/>`),
  light: picture(`${sky('#a92f12', '#f59a2c')}${rays}<circle cx='80' cy='91' r='19' fill='#fff3c9'/><path d='M0 80Q45 72 90 79T160 75V90H0Z' fill='#6d2110'/>`),
  night: picture(`${sky('#0a2350', '#1f6f86')}${stars}<path d='M0 70Q30 58 60 68T120 62T160 66V90H0Z' fill='#0b3a55'/><path d='M0 80Q50 70 90 78T160 74V90H0Z' fill='#061f38'/>`),
  word: picture(`${sky('#5b1f6e', '#e2556a')}<path d='M0 62L26 44L48 58L78 36L108 60L132 46L160 62V90H0Z' fill='#7d2a66' opacity='.8'/><path d='M0 74L34 60L70 72L104 58L160 76V90H0Z' fill='#3d1450'/>`),
  day: picture(`${sky('#1f6fc0', '#7cc6e8')}<circle cx='146' cy='13' r='6' fill='#fff1b8'/><path d='M0 66Q38 48 80 62T160 54V90H0Z' fill='#3f8f7a'/><path d='M0 78Q60 64 160 76V90H0Z' fill='#1f5f57'/>`)
}
