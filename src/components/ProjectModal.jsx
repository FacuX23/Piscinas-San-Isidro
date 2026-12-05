import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowDownUp,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Layers,
  MapPin,
  Maximize2,
  Snowflake,
  X,
} from 'lucide-react'
import Img from './Img'
import { photos } from '../data/images'
import { waLink } from '../data/site'

const ease = [0.22, 1, 0.36, 1]

// Transición "slow" fluida acelerada por GPU al abrir/cerrar la modal
const SLOW_SPRING = {
  type: 'spring',
  stiffness: 122,
  damping: 21,
  mass: 1.05,
}

export default function ProjectModal({ project, originOffset, onClose, onClosed, onPrev, onNext, hasMultiple }) {
  const [[photoIdx, imgDir], setPhotoState] = useState([0, 1])
  const reduce = useReducedMotion()

  const selectPhoto = (nextIdx, total) => {
    setPhotoState(([cur]) => {
      if (nextIdx === cur) return [cur, 1]
      const dir = nextIdx > cur ? 1 : -1
      const wrapped = ((nextIdx % total) + total) % total
      return [wrapped, dir]
    })
  }

  useEffect(() => {
    setPhotoState([0, 1])
  }, [project?.title])

  // Mide el alto real del contenido (igual que en Testimonials) para animar suave cuando cambia la altura de la foto o del texto
  const contentRef = useRef(null)
  const [height, setHeight] = useState('auto')

  useLayoutEffect(() => {
    const el = contentRef.current
    if (!el || !project) {
      setHeight('auto')
      return
    }
    const updateHeight = () => {
      const raw = el.offsetHeight
      if (!raw) return
      const maxH = Math.round(window.innerHeight * 0.9)
      setHeight(Math.min(raw, maxH))
    }
    updateHeight()
    const ro = new ResizeObserver(updateHeight)
    ro.observe(el)
    window.addEventListener('resize', updateHeight)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateHeight)
    }
  }, [project])

  // Pausa Lenis, bloquea el scroll del fondo y habilita Esc / flechas del teclado
  useEffect(() => {
    if (!project) return
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft' && hasMultiple) onPrev()
      else if (e.key === 'ArrowRight' && hasMultiple) onNext()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      window.__lenis?.start()
    }
  }, [project, onClose, onPrev, onNext, hasMultiple])

  if (typeof document === 'undefined') return null

  const gallery = project?.gallery?.length ? project.gallery : project ? [project.photo] : []
  const safeIdx = gallery.length ? photoIdx % gallery.length : 0
  const currentKey = gallery[safeIdx] ?? project?.photo
  const ox = reduce ? 0 : (originOffset?.x ?? 0)
  const oy = reduce ? 0 : (originOffset?.y ?? 24)
  const os = reduce ? 0.98 : (originOffset?.scale ?? 0.8)

  const specs = project
    ? [
        { Icon: Maximize2, label: 'Medidas', value: project.size },
        { Icon: ArrowDownUp, label: 'Profundidad', value: project.depth },
        { Icon: Layers, label: 'Estructura', value: project.structure },
        { Icon: Grid2x2, label: 'Revestimiento', value: project.finish },
        { Icon: Calendar, label: 'Plazo de obra', value: project.duration },
        { Icon: Snowflake, label: 'Climatización', value: project.climate },
      ]
    : []

  return createPortal(
    <AnimatePresence onExitComplete={onClosed}>
      {project && (
        <motion.div
          key="project-modal-layer"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[100] grid place-items-center p-3 sm:p-5 md:p-8"
        >
          {/* Fondo oscuro acelerado en GPU; bloquea clics a otras cards también durante el cierre */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.38, ease } }}
            transition={{ duration: 0.5, ease }}
            onClick={onClose}
            className="fixed inset-0 bg-[#041d28]/84 will-change-[opacity]"
          />

          {/* Tarjeta externa: anima entrada/salida desde la card y adapta su alto suavemente igual que Reseñas */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, x: ox, y: oy, scale: os }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: ox * 0.45, y: oy * 0.45, scale: Math.max(0.86, os), transition: { duration: 0.34, ease } }}
            transition={SLOW_SPRING}
            className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[24px] bg-espuma text-profunda shadow-[0_28px_80px_rgba(3,20,28,0.65)] will-change-transform [contain:layout_paint]"
          >
            <motion.div
              initial={false}
              animate={{ height }}
              transition={{ duration: 0.55, ease }}
              className="overflow-hidden"
            >
              <div
                ref={contentRef}
                className="flex flex-col p-2.5 sm:p-3.5 md:grid md:grid-cols-[0.92fr_1.08fr] md:items-stretch"
              >
                {/* Columna izquierda: imagen oculta define el alto natural y AnimatePresence desliza/funde suave encima */}
                <div className="relative h-56 shrink-0 overflow-clip rounded-[18px] bg-profunda sm:h-68 md:h-auto md:min-h-[31rem]">
                  {/* Imagen guía invisible en desktop: le da el alto real de cada foto al ResizeObserver sin salto brusco */}
                  <img
                    src={photos[currentKey]}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none invisible hidden max-h-[82svh] min-h-[31rem] w-full object-cover select-none md:block"
                  />

                  <AnimatePresence initial={false} custom={imgDir}>
                    <motion.div
                      key={`${project.title}-${currentKey}`}
                      custom={imgDir}
                      variants={{
                        enter: (d) => ({ opacity: 0, x: d * 36, scale: 1.03 }),
                        center: { opacity: 1, x: 0, scale: 1 },
                        exit: (d) => ({ opacity: 0, x: d * -36, scale: 1.01 }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.55, ease }}
                      drag={gallery.length > 1 ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -50) selectPhoto(safeIdx + 1, gallery.length)
                        else if (info.offset.x > 50) selectPhoto(safeIdx - 1, gallery.length)
                      }}
                      className={`absolute inset-0 will-change-transform ${
                        gallery.length > 1 ? 'cursor-grab touch-pan-y active:cursor-grabbing' : ''
                      }`}
                    >
                      <Img
                        src={photos[currentKey]}
                        alt={`${project.title}, ${project.place}`}
                        draggable={false}
                        className="size-full object-cover select-none"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-profunda/80 via-transparent to-profunda/25" />

                  <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-profunda/85 px-3.5 py-1.5 text-xs font-medium tracking-wide text-espuma capitalize sm:top-4 sm:left-4">
                    {project.type}
                  </span>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar ventana"
                    className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-profunda/85 text-espuma transition-colors hover:bg-profunda md:hidden"
                  >
                    <X className="size-4" />
                  </button>

                  {gallery.length > 1 && (
                    <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 gap-2 sm:inset-x-4 sm:bottom-4 sm:gap-2.5">
                      {gallery.map((imgKey, idx) => {
                        const active = idx === safeIdx
                        return (
                          <button
                            key={`${imgKey}-${idx}`}
                            type="button"
                            onClick={() => selectPhoto(idx, gallery.length)}
                            aria-label={`Ver imagen ${idx + 1} de ${project.title}`}
                            aria-pressed={active}
                            className={`relative aspect-[16/10] overflow-clip rounded-xl transition-opacity duration-300 ${
                              active ? 'opacity-100' : 'opacity-70 hover:opacity-95'
                            }`}
                          >
                            <Img src={photos[imgKey]} alt="" draggable={false} className="size-full object-cover" />
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-0 rounded-xl border-2 transition-colors duration-300 ${
                                active ? 'border-white' : 'border-white/30'
                              }`}
                            />
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* Columna derecha: ficha técnica con scroll interno suave cuando la pantalla es baja */}
                <div
                  data-lenis-prevent
                  className="flex max-h-[calc(90svh-15.5rem)] min-h-0 flex-1 flex-col justify-between overflow-y-auto overscroll-contain p-4 [-webkit-overflow-scrolling:touch] sm:max-h-[calc(90svh-18.5rem)] sm:p-6 md:max-h-[82svh] md:px-8 md:py-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="flex items-center gap-1.5 text-sm font-medium text-profunda/75">
                        <MapPin className="size-4 shrink-0 text-venecita" />
                        <span>
                          {project.place} · {project.year}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar ventana"
                        className="hidden size-10 shrink-0 place-items-center rounded-full bg-lavada text-profunda transition-colors hover:bg-profunda hover:text-espuma md:grid"
                      >
                        <X className="size-4" strokeWidth={2.2} />
                      </button>
                    </div>

                    <h3
                      id="project-modal-title"
                      className="mt-1.5 text-2xl font-semibold tracking-tight text-profunda sm:mt-2 sm:text-4xl [font-stretch:92%]"
                    >
                      {project.title}
                    </h3>

                    {project.summary && (
                      <p className="mt-2.5 text-sm leading-relaxed text-profunda/75 sm:mt-3 sm:text-[15px]">{project.summary}</p>
                    )}

                    <dl className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-2.5">
                      {specs.map(({ Icon, label, value }) => (
                        <div
                          key={label}
                          className="flex items-center gap-2.5 rounded-2xl bg-lavada/80 px-3 py-2.5 sm:gap-3 sm:px-3.5"
                        >
                          <Icon className="size-4 shrink-0 text-venecita sm:size-[18px]" strokeWidth={1.8} />
                          <div className="min-w-0">
                            <dt className="text-[11px] leading-tight text-profunda/65 sm:text-xs">{label}</dt>
                            <dd className="mt-0.5 text-xs leading-snug font-semibold text-profunda sm:text-[13.5px]">{value}</dd>
                          </div>
                        </div>
                      ))}
                    </dl>

                    {project.features?.length > 0 && (
                      <ul className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="rounded-full border border-profunda/10 bg-lavada/45 px-3 py-1 text-xs font-medium text-profunda/85"
                          >
                            {feat}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 pt-1 sm:mt-6 sm:gap-2.5">
                    {/* <a
                      href={waLink(
                        `Hola, vi la obra "${project.title}" (${project.size}) en la web y quiero consultar por un proyecto similar.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-sol px-4 py-3 text-center text-sm font-semibold text-profunda transition-colors hover:bg-profunda hover:text-espuma sm:px-5 sm:py-3.5 sm:text-[15px]"
                    >
                      <span>Consultar por un proyecto similar</span>
                      <ArrowUpRight className="size-4 shrink-0" strokeWidth={2.2} />
                    </a> */}

                    {hasMultiple && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={onPrev}
                          aria-label="Obra anterior"
                          className="grid size-10 place-items-center rounded-full bg-sol border border-profunda/15 text-profunda transition-colors hover:bg-profunda hover:text-espuma sm:size-11"
                        >
                          <ChevronLeft className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={onNext}
                          aria-label="Siguiente obra"
                          className="grid size-10 place-items-center rounded-full bg-sol border border-profunda/15 text-profunda transition-colors hover:bg-profunda hover:text-espuma sm:size-11"
                        >
                          <ChevronRight className="size-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
