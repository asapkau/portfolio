"use client"

import { useEffect, useRef, useState } from "react"

// 8x8 Bayer dithering matrix
const bayer8x8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
]

const bayer4x4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]

const bayer2x2 = [
  [0, 2],
  [3, 1],
]

type DitheringShape = "wave" | "simplex" | "warp" | "dots" | "ripple" | "swirl" | "sphere"
type DitheringType = "2x2" | "4x4" | "8x8" | "random"

interface DitheringShaderProps {
  colorBack?: string
  colorFront?: string
  colorFrontEnd?: string
  shape?: DitheringShape
  type?: DitheringType
  pxSize?: number
  speed?: number
  className?: string
  style?: React.CSSProperties
}

function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return [0, 0, 0]
  return [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16),
  ]
}

function getBayerMatrix(ditherType: DitheringType) {
  switch (ditherType) {
    case "2x2": return { matrix: bayer2x2, size: 2, max: 4 }
    case "4x4": return { matrix: bayer4x4, size: 4, max: 16 }
    case "8x8": return { matrix: bayer8x8, size: 8, max: 64 }
    default: return { matrix: bayer8x8, size: 8, max: 64 }
  }
}

function hash21(x: number, y: number): number {
  let h = x * 374761393 + y * 668265263
  h = (h ^ (h >> 13)) * 1274126177
  return ((h ^ (h >> 16)) >>> 0) / 4294967296
}

function lerpRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ]
}

export function DitheringShader({
  colorBack = "#000000",
  colorFront = "#ffffff",
  colorFrontEnd,
  shape = "wave",
  type = "8x8",
  pxSize = 4,
  speed = 1,
  className = "",
  style = {},
}: DitheringShaderProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const startRef = useRef<number>(0)
  const sizeRef = useRef({ w: 0, h: 0 })
  const [mounted, setMounted] = useState(false)

  // Track wrapper size with ResizeObserver
  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const updateSize = () => {
      const rect = wrapper.getBoundingClientRect()
      sizeRef.current = { w: Math.floor(rect.width), h: Math.floor(rect.height) }
    }

    updateSize()
    setMounted(true)

    const ro = new ResizeObserver(() => {
      updateSize()
    })
    ro.observe(wrapper)

    return () => ro.disconnect()
  }, [])

  // Animation loop
  useEffect(() => {
    if (!mounted) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    startRef.current = performance.now()

    const bgRgb = hexToRgb(colorBack)
    const fgRgbStart = hexToRgb(colorFront)
    const fgRgbEnd = colorFrontEnd ? hexToRgb(colorFrontEnd) : null
    const { matrix, size: bayerSize, max: bayerMax } = getBayerMatrix(type)
    const isRandom = type === "random"

    const render = () => {
      const { w, h } = sizeRef.current
      if (w === 0 || h === 0) {
        animRef.current = requestAnimationFrame(render)
        return
      }

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }

      const t = ((performance.now() - startRef.current) / 1000) * speed
      const cols = Math.ceil(w / pxSize)
      const rows = Math.ceil(h / pxSize)

      const imageData = ctx.createImageData(w, h)
      const data = imageData.data

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const nx = (col / cols) - 0.5
          const ny = (row / rows) - 0.5

          let val = 0

          switch (shape) {
            case "wave": {
              const ux = nx * 4
              const wave = Math.cos(0.5 * ux * 6.28 - 2 * t) *
                Math.sin(1.5 * ux * 6.28 + t) *
                (0.75 + 0.25 * Math.cos(3 * t))
              const d = ny + wave * 0.15
              val = 1 - Math.min(1, Math.max(0, (d + 0.4) / 0.8))
              break
            }
            case "ripple": {
              const dist = Math.sqrt(nx * nx + ny * ny)
              val = Math.sin(Math.pow(dist, 1.7) * 45 - 3 * t) * 0.5 + 0.5
              break
            }
            case "swirl": {
              const l = Math.sqrt(nx * nx + ny * ny)
              const angle = 6 * Math.atan2(ny, nx) + 4 * t
              const twist = 1.2
              const offset = Math.pow(Math.max(l, 0.001), -twist) + angle / (2 * Math.PI)
              const mid = Math.min(1, Math.max(0, Math.pow(l, twist) * 4))
              val = mid * (offset - Math.floor(offset))
              break
            }
            case "dots": {
              const dx = nx * 30
              const dy = ny * 30
              const stripeIdx = Math.floor(dx / Math.PI)
              const rand = Math.abs(Math.sin(stripeIdx * 127.1)) * 0.8 + 0.1
              const sign = rand > 0.5 ? 1 : -1
              val = Math.sin(dx) * Math.cos(dy - 5 * sign * rand * t)
              val = Math.pow(Math.abs(val), 6)
              break
            }
            case "simplex":
            case "warp":
            default: {
              val = 0.5
                + 0.25 * Math.sin(nx * 12 + t * 1.1) * Math.cos(ny * 8 - t * 0.7)
                + 0.15 * Math.sin(nx * 20 - t * 0.9 + ny * 15)
                + 0.1 * Math.cos(ny * 25 + t * 1.3 + nx * 10)
              val = Math.min(1, Math.max(0, val))
              break
            }
          }

          // Apply Bayer dithering
          let dither: number
          if (isRandom) {
            dither = hash21(col, row) < val ? 1 : 0
          } else {
            const bx = col % bayerSize
            const by = row % bayerSize
            const threshold = matrix[by][bx] / bayerMax
            dither = val > threshold ? 1 : 0
          }

          // Fill pixel block — gradient across horizontal axis
          const gradientT = col / cols
          const fgRgb = fgRgbEnd ? lerpRgb(fgRgbStart, fgRgbEnd, gradientT) : fgRgbStart
          const rgb = dither === 1 ? fgRgb : bgRgb
          const startX = col * pxSize
          const startY = row * pxSize
          const endX = Math.min(startX + pxSize, w)
          const endY = Math.min(startY + pxSize, h)

          for (let py = startY; py < endY; py++) {
            for (let px = startX; px < endX; px++) {
              const idx = (py * w + px) * 4
              data[idx] = rgb[0]
              data[idx + 1] = rgb[1]
              data[idx + 2] = rgb[2]
              data[idx + 3] = 255
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0)
      animRef.current = requestAnimationFrame(render)
    }

    animRef.current = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animRef.current)
    }
  }, [mounted, colorBack, colorFront, shape, type, pxSize, speed])

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{
        overflow: "hidden",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  )
}
