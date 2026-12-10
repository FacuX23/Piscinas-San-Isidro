import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { ChevronsLeftRight, ChevronsUpDown } from 'lucide-react'
import Img from './Img'

const clamp = (v, min = 0, max = 100) => Math.max(min, Math.min(max, v))

// ComparisonSlider 100% acelerado en GPU (sub-píxel real con translate3d, cero `left` ni `clip-path` que peguen saltos de 1px).
// - autoAnimate: movimiento orgánico suave alrededor del centro (~45%–55%) y retorno fluido inmediato al soltar.
// - enableInertia: inercia suave y amortiguada al arrastrar y soltar.
// - Sin efecto hover en la manija (solo scale-110 mientras se arrastra) y `will-change: transform` en el SVG y capas móviles.
// - Imágenes 100% a color real (sin filtro blanco y negro).
export default function ComparisonSlider({
  beforeImage,
  afterImage,
  before,
  after,
  beforeAlt = 'Antes',
  afterAlt = 'Después',
  initialPosition = 50,
  orientation = 'horizontal',
  enableInertia = true,
  dragOnHover = false,
  autoAnimate = false,
  dividerWidth = 3,
  dividerColor = '#ffffff',
  showHandle = true,
  handleSize = 48,
  handleColor = '#ffffff',
  handleIcon,
  onPositionChange,
  className = '',
  imageClassName = '',
  showLabels = true,
  labelText = { before: 'Antes', after: 'Después' },
  labelPosition = 'top-left',
  labelClassName = '',
  beforeLabelClassName = '',
  afterLabelClassName = '',
  showPercentage = false,
  percentagePosition = 'top',
  onDragStart,
  onDragEnd,
  ariaLabel = 'Comparar antes y después',
  reducedMotion = false,
}) {
  const beforeSrc = beforeImage ?? before
  const afterSrc = afterImage ?? after
  const isVertical = orientation === 'vertical'

  const wrapRef = useRef(null)
  const handleBtnRef = useRef(null)
  const pctBadgeRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const sysReduce = useReducedMotion()
  const shouldReduce = reducedMotion && sysReduce
  const inView = useInView(wrapRef, { amount: 0.1 })

  const pos = useMotionValue(clamp(initialPosition))

  // Estado interno en rAF (cero re-renders de React durante la animación)
  const stateRef = useRef({
    current: clamp(initialPosition),
    pointer: clamp(initialPosition),
    velocity: 0,
    dragging: false,
    lastPointerPos: clamp(initialPosition),
    lastPointerTime: 0,
    phaseTime: 0,
  })

  const callbacksRef = useRef({ onPositionChange, onDragStart, onDragEnd })
  callbacksRef.current = { onPositionChange, onDragStart, onDragEnd }

  // Recorte sub-píxel por GPU usando contra-traslación (translate3d opuestos: la máscara se desliza en sub-píxeles sin mover la foto)
  const beforeOuterTransform = useTransform(pos, (v) =>
    isVertical ? `translate3d(0, ${v - 100}%, 0)` : `translate3d(${v - 100}%, 0, 0)`,
  )
  const beforeInnerTransform = useTransform(pos, (v) =>
    isVertical ? `translate3d(0, ${100 - v}%, 0)` : `translate3d(${100 - v}%, 0, 0)`,
  )
  const afterOuterTransform = useTransform(pos, (v) =>
    isVertical ? `translate3d(0, ${v}%, 0)` : `translate3d(${v}%, 0, 0)`,
  )
  const afterInnerTransform = useTransform(pos, (v) =>
    isVertical ? `translate3d(0, ${-v}%, 0)` : `translate3d(${-v}%, 0, 0)`,
  )
  const dividerTrackTransform = useTransform(pos, (v) =>
    isVertical ? `translate3d(0, ${v}%, 0)` : `translate3d(${v}%, 0, 0)`,
  )

  useEffect(() => {
    if (!inView || shouldReduce) return

    let rafId = 0
    let prevNow = performance.now()
    let lastAria = Math.round(stateRef.current.current)

    const tick = (now) => {
      rafId = requestAnimationFrame(tick)
      if (document.hidden) {
        prevNow = now
        return
      }

      // dt suavizado para evitar micro-saltos si el navegador varía entre cuadros
      const rawDt = (now - prevNow) / 1000
      prevNow = now
      if (rawDt <= 0) return
      const dt = Math.min(0.04, rawDt)
      const s = stateRef.current

      if (s.dragging) {
        const follow = 1 - Math.exp(-dt * 20)
        s.current += (s.pointer - s.current) * follow
      } else {
        if (enableInertia && Math.abs(s.velocity) > 0.02) {
          s.current = clamp(s.current + s.velocity * dt)
          s.velocity *= Math.exp(-dt * 5.2)
          if (s.current <= 0.1 || s.current >= 99.9) s.velocity *= 0.4
          if (Math.abs(s.velocity) <= 0.02) s.velocity = 0
        } else {
          s.velocity = 0
        }

        if (autoAnimate) {
          s.phaseTime += dt
          const t = s.phaseTime
          const waveOffset =
            Math.sin(t * 0.84) * 2.85 +
            Math.sin(t * 0.51 + 1.35) * 1.45 +
            Math.sin(t * 1.39 + 2.6) * 0.7
          const autoTarget = clamp(initialPosition + waveOffset)

          const inertiaFactor = Math.min(1, Math.abs(s.velocity) / 35)
          const pullRate = 1.85 * (1 - inertiaFactor * 0.7)
          const pull = 1 - Math.exp(-dt * pullRate)
          s.current += (autoTarget - s.current) * pull
        }
      }

      s.current = clamp(s.current)
      pos.set(s.current)
      callbacksRef.current.onPositionChange?.(s.current)

      // Actualiza atributos ARIA directo en el DOM sin disparar re-renders de React
      const rounded = Math.round(s.current)
      if (rounded !== lastAria) {
        lastAria = rounded
        const btn = handleBtnRef.current
        if (btn) {
          btn.setAttribute('aria-valuenow', String(rounded))
          btn.setAttribute('aria-valuetext', `${rounded}% ${labelText?.before ?? 'Antes'}`)
        }
        if (pctBadgeRef.current) {
          pctBadgeRef.current.textContent = `${rounded}%`
        }
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, shouldReduce, autoAnimate, enableInertia, initialPosition, labelText?.before, pos])

  const readPointerPct = (clientX, clientY) => {
    const el = wrapRef.current
    if (!el) return stateRef.current.current
    const rect = el.getBoundingClientRect()
    const raw = isVertical
      ? ((clientY - rect.top) / rect.height) * 100
      : ((clientX - rect.left) / rect.width) * 100
    return clamp(raw)
  }

  const movePointer = (clientX, clientY) => {
    const next = readPointerPct(clientX, clientY)
    const s = stateRef.current
    const now = performance.now()
    const dt = now - s.lastPointerTime

    if (enableInertia && dt > 2 && dt < 120) {
      const instVel = ((next - s.lastPointerPos) / dt) * 1000 * 0.42
      s.velocity = s.velocity * 0.6 + clamp(instVel, -95, 95) * 0.4
    } else if (dt >= 120) {
      s.velocity = 0
    }

    s.pointer = next
    s.lastPointerPos = next
    s.lastPointerTime = now

    if (shouldReduce) {
      s.current = next
      pos.set(next)
    }
  }

  const finishDrag = () => {
    const s = stateRef.current
    if (!s.dragging) return
    s.dragging = false
    setIsDragging(false)

    if (!enableInertia || performance.now() - s.lastPointerTime > 85) {
      s.velocity = 0
    }
    callbacksRef.current.onDragEnd?.()
  }

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 4
    const s = stateRef.current
    let next = null
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = s.current - step
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = s.current + step
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = 100
    if (next === null) return
    e.preventDefault()
    s.velocity = 0
    s.current = clamp(next)
    s.pointer = s.current
    pos.set(s.current)
  }

  const isBottomLabels = labelPosition === 'bottom-left' || labelPosition === 'bottom-right'
  const initRounded = Math.round(clamp(initialPosition))
  const DefaultIcon = isVertical ? ChevronsUpDown : ChevronsLeftRight

  return (
    <div
      ref={wrapRef}
      onPointerDown={(e) => {
        if (dragOnHover) return
        const s = stateRef.current
        const pct = readPointerPct(e.clientX, e.clientY)
        s.dragging = true
        s.pointer = pct
        s.lastPointerPos = pct
        s.lastPointerTime = performance.now()
        s.velocity = 0
        setIsDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
        callbacksRef.current.onDragStart?.()
      }}
      onPointerMove={(e) => {
        if (dragOnHover) {
          const s = stateRef.current
          s.dragging = true
          movePointer(e.clientX, e.clientY)
          return
        }
        if (stateRef.current.dragging) movePointer(e.clientX, e.clientY)
      }}
      onPointerLeave={() => {
        if (dragOnHover) stateRef.current.dragging = false
      }}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      style={{ cursor: isVertical ? 'ns-resize' : 'ew-resize' }}
      className={`relative overflow-clip rounded-panel bg-profunda select-none ${
        isVertical ? 'touch-pan-x' : 'touch-pan-y'
      } ${className}`}
    >
      {/* Capa DESPUÉS (colores reales sin filtros) */}
      <div className="absolute inset-0">
        <Img
          src={afterSrc}
          alt={afterAlt}
          className={`size-full object-cover ${imageClassName}`}
          draggable={false}
        />
      </div>

      {/* Etiqueta DESPUÉS recortada en sub-píxeles por contra-traslación GPU */}
      {showLabels && labelText?.after && (
        <motion.div
          className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
          style={{ transform: afterOuterTransform }}
        >
          <motion.div className="absolute inset-0 will-change-transform" style={{ transform: afterInnerTransform }}>
            <span
              className={`absolute ${isBottomLabels ? 'bottom-4' : 'top-4'} right-4 rounded-full bg-sol px-3.5 py-1.5 text-sm font-semibold text-profunda shadow-sm ${labelClassName} ${afterLabelClassName}`}
            >
              {labelText.after}
            </span>
          </motion.div>
        </motion.div>
      )}

      {/* Capa ANTES recortada en sub-píxeles por contra-traslación GPU (sin clip-path ni saltos de píxel entero) */}
      <motion.div
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        style={{ transform: beforeOuterTransform }}
      >
        <motion.div className="absolute inset-0 will-change-transform" style={{ transform: beforeInnerTransform }}>
          <Img
            src={beforeSrc}
            alt={beforeAlt}
            className={`size-full object-cover ${imageClassName}`}
            draggable={false}
          />

          {showLabels && labelText?.before && (
            <span
              className={`pointer-events-none absolute ${isBottomLabels ? 'bottom-4' : 'top-4'} left-4 rounded-full bg-profunda/80 px-3.5 py-1.5 text-sm font-medium text-espuma shadow-sm backdrop-blur-md ${labelClassName} ${beforeLabelClassName}`}
            >
              {labelText.before}
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Indicador opcional de porcentaje */}
      {showPercentage && (
        <span
          ref={pctBadgeRef}
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-profunda/80 px-3 py-1 text-xs font-medium text-espuma tabular-nums backdrop-blur-md ${
            percentagePosition === 'bottom' ? 'bottom-4' : 'top-4'
          }`}
        >
          {initRounded}%
        </span>
      )}

      {/* Pista completa desplazada con translate3d sub-píxel (evita el redondeo a 1px de `left: %`) */}
      <motion.div
        className="pointer-events-none absolute inset-0 will-change-transform [backface-visibility:hidden]"
        style={{ transform: dividerTrackTransform }}
      >
        <span
          aria-hidden="true"
          style={
            isVertical
              ? { height: dividerWidth, marginTop: -dividerWidth / 2, backgroundColor: dividerColor }
              : { width: dividerWidth, marginLeft: -dividerWidth / 2, backgroundColor: dividerColor }
          }
          className={`absolute will-change-transform ${
            isVertical ? 'inset-x-0 top-0' : 'inset-y-0 left-0'
          } shadow-[0_0_12px_rgba(0,0,0,0.35)]`}
        />

        {showHandle && (
          <button
            ref={handleBtnRef}
            type="button"
            role="slider"
            aria-label={ariaLabel}
            aria-orientation={orientation}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={initRounded}
            aria-valuetext={`${initRounded}% ${labelText?.before ?? 'Antes'}`}
            onKeyDown={onKeyDown}
            style={{
              width: handleSize,
              height: handleSize,
              backgroundColor: handleColor,
              cursor: isVertical ? 'ns-resize' : 'ew-resize',
            }}
            className={`pointer-events-auto absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-profunda shadow-lg transition-transform duration-150 will-change-transform [backface-visibility:hidden] [&_svg]:will-change-transform ${
              isVertical ? 'top-0 left-1/2' : 'top-1/2 left-0'
            } ${isDragging ? 'scale-110' : 'scale-100'}`}
          >
            {handleIcon ?? (
              <DefaultIcon
                style={{ willChange: 'transform' }}
                className="size-5 will-change-transform [backface-visibility:hidden]"
                strokeWidth={2.2}
              />
            )}
          </button>
        )}
      </motion.div>
    </div>
  )
}
