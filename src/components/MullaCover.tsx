import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

// Animated Mulla logo cover. The pixel symbol drops in square by square, the
// wordmark rises letter by letter, holds, then leaves, on a loop (timing lives
// in the .kh-mulla rules in styles.css). Behind it, a canvas draws a slowly
// shifting field of greens with ordered (Bayer) dithering, echoing the pixel
// symbol. The loop restarts whenever the surrounding project card is hovered.
// Colors sampled from the Mulla brand banner.
const BG = '#023928'
const MINT = '#00fb87'

// Background shades, darkest to lightest. Kept low in contrast so the mint
// logo always reads clearly.
const GREENS: Array<[number, number, number]> = [
  [1, 38, 27],
  [2, 57, 40],
  [4, 74, 50],
  [8, 92, 60],
]

// 4x4 Bayer threshold matrix, normalised to 0..1.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (v) => (v + 0.5) / 16,
)

const PIXEL = 4 // CSS px per dither pixel
const FPS = 14

function DitherField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let image: ImageData | null = null
    let raf = 0
    let last = 0
    let visible = true
    const t0 = performance.now()

    const draw = (time: number) => {
      if (!image) return
      const t = (time - t0) / 1000
      const data = image.data
      const levels = GREENS.length - 1
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          // Overlapping slow waves give a drifting, cloud-like value field.
          const v =
            0.5 +
            0.22 * Math.sin(x * 0.06 + t * 0.55) +
            0.18 * Math.sin((x + y) * 0.045 - t * 0.4) +
            0.12 * Math.sin(y * 0.09 + t * 0.8) +
            0.08 * Math.sin(Math.hypot(x - w / 2, y - h / 2) * 0.12 - t * 0.9)
          const scaled = Math.min(Math.max(v, 0), 0.999) * levels
          const base = Math.floor(scaled)
          const idx = base + (scaled - base > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0)
          const [r, g, b] = GREENS[Math.min(idx, levels)]
          const o = (y * w + x) * 4
          data[o] = r
          data[o + 1] = g
          data[o + 2] = b
          data[o + 3] = 255
        }
      }
      ctx.putImageData(image, 0, 0)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = Math.max(1, Math.ceil(rect.width / PIXEL))
      h = Math.max(1, Math.ceil(rect.height / PIXEL))
      canvas.width = w
      canvas.height = h
      image = ctx.createImageData(w, h)
      draw(performance.now())
    }

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || time - last < 1000 / FPS) return
      last = time
      draw(time)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)

    if (!reduced) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full [image-rendering:pixelated]"
    />
  )
}

// Symbol squares, ordered left to right so they land in sequence.
const SQUARES = [
  'M193.818 363.206H0V557.044H193.818V363.206Z',
  'M387.637 169.367H193.818V363.206H387.637V169.367Z',
  'M581.455 363.206H387.636V557.044H581.455V363.206Z',
  'M775.273 169.367H581.455V363.206H775.273V169.367Z',
  'M969.092 363.206H775.273V557.044H969.092V363.206Z',
]

const REGISTERED = [
  'M837.089 209.294C839.794 209.385 842.471 208.715 844.816 207.362L844.011 203.176C842.075 204.651 839.68 205.392 837.25 205.269C835.001 205.307 832.819 204.503 831.133 203.015C830.325 202.325 829.686 201.457 829.268 200.48C828.849 199.503 828.661 198.442 828.718 197.38C828.672 195.178 829.48 193.044 830.972 191.424C831.764 190.613 832.718 189.979 833.772 189.563C834.826 189.147 835.957 188.958 837.089 189.009C839.201 189.029 841.265 189.643 843.045 190.78V188.687V186.594C840.854 185.477 838.42 184.924 835.962 184.984C834.247 184.914 832.536 185.191 830.931 185.8C829.327 186.409 827.862 187.336 826.625 188.526C825.441 189.666 824.512 191.045 823.902 192.572C823.291 194.099 823.012 195.738 823.084 197.38C823.015 198.999 823.295 200.613 823.906 202.114C824.517 203.614 825.445 204.965 826.625 206.074C828.037 207.328 829.702 208.265 831.508 208.82C833.313 209.376 835.216 209.537 837.089 209.294Z',
  'M835.318 219.759C838.294 219.919 841.269 219.442 844.045 218.359C846.822 217.276 849.335 215.613 851.416 213.48C853.477 211.347 855.094 208.825 856.172 206.061C857.25 203.297 857.767 200.346 857.694 197.381C857.785 194.413 857.276 191.457 856.197 188.69C855.119 185.924 853.492 183.404 851.416 181.281C849.329 179.119 846.828 177.4 844.063 176.226C841.297 175.051 838.323 174.446 835.318 174.446C832.314 174.446 829.34 175.051 826.574 176.226C823.808 177.4 821.307 179.119 819.22 181.281C817.144 183.404 815.518 185.924 814.439 188.69C813.36 191.457 812.851 194.413 812.942 197.381C812.869 200.346 813.387 203.297 814.465 206.061C815.543 208.825 817.159 211.347 819.22 213.48C821.314 215.596 823.829 217.248 826.602 218.33C829.376 219.412 832.345 219.898 835.318 219.759ZM822.118 183.374C823.838 181.646 825.883 180.275 828.134 179.339C830.386 178.403 832.8 177.922 835.238 177.922C837.676 177.922 840.09 178.403 842.342 179.339C844.593 180.275 846.637 181.646 848.358 183.374C851.594 187.231 853.368 192.104 853.368 197.139C853.368 202.174 851.594 207.048 848.358 210.904C846.637 212.632 844.593 214.004 842.342 214.939C840.09 215.875 837.676 216.356 835.238 216.356C832.8 216.356 830.386 215.875 828.134 214.939C825.883 214.004 823.838 212.632 822.118 210.904C818.882 207.048 817.108 202.174 817.108 197.139C817.108 192.104 818.882 187.231 822.118 183.374Z',
]

// Wordmark letters: M, u, l, l, a.
const LETTERS = [
  'M1503.06 397.015H1500.8L1334.51 18.3535H1209.75V557.044H1306.66V172.426H1310.04L1475.37 557.044H1528.33L1693.82 172.426H1696.88V557.044H1793.79V18.3535H1669.19L1503.06 397.015Z',
  'M2173.21 368.519C2173.71 383.579 2171.11 398.582 2165.58 412.595C2160.04 426.609 2151.68 439.335 2141.02 449.982C2130.82 460.439 2118.59 468.692 2105.08 474.23C2091.56 479.769 2077.06 482.475 2062.46 482.182C2047.69 482.384 2033.04 479.593 2019.39 473.977C2005.73 468.36 1993.35 460.035 1983 449.503C1972.65 438.971 1964.54 426.451 1959.16 412.698C1953.78 398.945 1951.25 384.245 1951.71 369.485V170.977H1860.75V371.417C1858.31 422.813 1875.59 473.201 1909.05 512.288C1924.32 529.999 1943.33 544.107 1964.71 553.599C1986.08 563.092 2009.3 567.732 2032.68 567.187C2063.08 567.511 2093 559.582 2119.25 544.244C2145.5 528.906 2167.1 506.733 2181.74 480.089H2184L2213.3 557.044H2264V170.655H2173.21V368.519Z',
  'M2421.6 0H2330.65V557.044H2421.6V0Z',
  'M2578.4 0H2487.44V557.044H2578.4V0Z',
  'M2953.64 201.727C2922.41 173.875 2873.15 160.03 2806.34 160.03C2780.57 160.07 2754.9 163.205 2729.88 169.367C2710.21 173.534 2690.93 179.351 2672.25 186.755C2665.11 189.252 2658.22 192.377 2651.64 196.093L2678.36 271.599L2694.46 264.838C2709.87 259.401 2725.63 254.991 2741.63 251.636C2760.75 247.273 2780.29 245.006 2799.9 244.874C2872.83 244.874 2909.21 272.404 2909.21 327.143C2874.92 317.081 2839.33 312.144 2803.6 312.492C2744.04 312.492 2698.97 324.567 2668.870 348.555C2654.45 359.504 2642.84 373.726 2635 390.046C2627.17 406.366 2623.32 424.317 2623.79 442.416C2623.46 459.72 2627.2 476.859 2634.69 492.46C2642.18 508.061 2653.22 521.689 2666.93 532.251C2699.24 556.737 2739.12 569.101 2779.62 567.187C2849.81 567.187 2899.06 543.843 2927.88 497.637H2928.68L2954.28 557.044H3000V333.905C3000.16 273.692 2984.87 229.097 2953.64 201.727ZM2905.34 398.464C2905.31 411.267 2902.68 423.93 2897.61 435.69C2892.55 447.449 2885.16 458.062 2875.88 466.887C2866.13 476.76 2854.45 484.526 2841.58 489.705C2828.7 494.883 2814.9 497.364 2801.03 496.993C2745.49 496.993 2716.51 473.649 2716.51 437.908C2716.67 428.827 2719.23 419.95 2723.92 412.175C2728.61 404.4 2735.28 398.003 2743.24 393.634C2766.75 380.741 2793.42 374.769 2820.19 376.407C2849.53 375.84 2878.76 380.249 2906.63 389.448L2905.34 398.464Z',
]

const order = (i: number) => ({ '--i': i }) as CSSProperties

export function MullaCover({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(0)

  // Remounting the SVG restarts its CSS animations.
  useEffect(() => {
    const card = ref.current?.closest('.kh-project')
    if (!card) return
    const replay = () => setRun((n) => n + 1)
    card.addEventListener('mouseenter', replay)
    return () => card.removeEventListener('mouseenter', replay)
  }, [])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="kh-mulla absolute inset-0 flex items-center justify-center"
      style={{ backgroundColor: BG, color: MINT }}
    >
      <DitherField />
      <svg
        key={run}
        viewBox="0 0 3000 568"
        className="relative w-[62%] overflow-visible"
        fill="currentColor"
        aria-hidden="true"
      >
        {SQUARES.map((d, i) => (
          <path key={d} d={d} className="kh-mulla-sq" style={order(i)} />
        ))}
        <g className="kh-mulla-reg">
          {REGISTERED.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {LETTERS.map((d, i) => (
          <path key={d} d={d} className="kh-mulla-ch" style={order(i)} />
        ))}
      </svg>
    </div>
  )
}
