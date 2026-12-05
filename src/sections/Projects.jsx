import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Panel from '../components/Panel'
import SplitText from '../components/SplitText'
import Img from '../components/Img'
import ProjectModal from '../components/ProjectModal'
import { PROJECTS } from '../data/site'
import { photos } from '../data/images'

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'residencial', label: 'Residenciales' },
  { id: 'comercial', label: 'Comerciales' },
]

export default function Projects() {
  const [filter, setFilter] = useState('todos')
  const [selectedTitle, setSelectedTitle] = useState(null)
  const [isClosing, setIsClosing] = useState(false)
  const [originOffset, setOriginOffset] = useState({ x: 0, y: 28, scale: 0.86 })

  const modalLocked = Boolean(selectedTitle) || isClosing

  const list = PROJECTS.filter((p) => filter === 'todos' || p.type === filter)
  const selectedIdx = selectedTitle ? list.findIndex((p) => p.title === selectedTitle) : -1
  const selectedProject = selectedIdx >= 0 ? list[selectedIdx] : PROJECTS.find((p) => p.title === selectedTitle) ?? null

  const openProject = useCallback(
    (title, el) => {
      if (modalLocked) return
      if (el && typeof window !== 'undefined') {
        const r = el.getBoundingClientRect()
        const vw = window.innerWidth
        const vh = window.innerHeight
        const isMobile = vw < 768
        const cx = r.left + r.width / 2 - vw / 2
        const cy = r.top + r.height / 2 - vh / 2
        setOriginOffset(
          isMobile
            ? { x: 0, y: Math.max(-60, Math.min(60, cy * 0.25)), scale: 0.9 }
            : { x: cx * 0.55, y: cy * 0.55, scale: 0.72 },
        )
      }
      setSelectedTitle(title)
    },
    [modalLocked],
  )

  const closeModal = useCallback(() => {
    setSelectedTitle((cur) => {
      if (cur) setIsClosing(true)
      return null
    })
  }, [])

  const prevProject = useCallback(() => {
    if (!list.length) return
    const i = selectedIdx >= 0 ? selectedIdx : 0
    setOriginOffset({ x: -24, y: 0, scale: 0.98 })
    setSelectedTitle(list[(i - 1 + list.length) % list.length].title)
  }, [list, selectedIdx])

  const nextProject = useCallback(() => {
    if (!list.length) return
    const i = selectedIdx >= 0 ? selectedIdx : 0
    setOriginOffset({ x: 24, y: 0, scale: 0.98 })
    setSelectedTitle(list[(i + 1) % list.length].title)
  }, [list, selectedIdx])

  return (
    <Panel id="proyectos" tone="light">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SplitText
          text={'Obras que ya\nestán en uso.'}
          className="text-[clamp(2.2rem,5.5vw,4.6rem)] leading-[0.98] text-balance font-semibold tracking-[-0.03em] [font-stretch:88%]"
        />
        <div role="tablist" aria-label="Filtrar proyectos" className="flex gap-1 self-start rounded-full bg-lavada p-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              disabled={modalLocked}
              onClick={() => setFilter(f.id)}
              className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors md:px-5"
            >
              {filter === f.id && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-profunda"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative ${filter === f.id ? 'text-espuma' : 'text-profunda/70'}`}>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul
        layout
        aria-hidden={modalLocked || undefined}
        className={`mt-10 grid gap-3 sm:grid-cols-2 md:mt-14 md:gap-4 lg:grid-cols-3 ${
          modalLocked ? 'pointer-events-none select-none' : ''
        }`}
      >
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => openProject(p.title, e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openProject(p.title, e.currentTarget)
                }
              }}
              tabIndex={modalLocked ? -1 : 0}
              role="button"
              aria-haspopup="dialog"
              aria-label={`Ver ficha completa de ${p.title}, ${p.place}`}
              className="group relative aspect-[4/5] cursor-pointer overflow-clip rounded-panel bg-profunda text-left"
            >
              <Img
                src={photos[p.photo]}
                alt={`${p.title}, ${p.place}`}
                className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-profunda/90 via-profunda/15 to-transparent" />

              {/* Fijo en GPU y sin scale en hover para que el círculo ni la flecha se muevan */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 grid size-10 translate-z-0 place-items-center rounded-full bg-white/15 text-espuma backdrop-blur-md transition-colors duration-300 [backface-visibility:hidden] group-hover:bg-sol group-hover:text-profunda"
              >
                <ArrowUpRight className="size-5" />
              </span>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-espuma md:p-6">
                <p className="flex items-center gap-1.5 text-sm text-espuma/80">
                  <MapPin className="size-4" />
                  {p.place}
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.title}</h3>
                <div className="grid grid-rows-[1fr] transition-all duration-500 md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-within:grid-rows-[1fr]">
                  <ul className="flex flex-wrap gap-2 overflow-hidden pt-3">
                    {[p.size, p.detail, p.year].map((t) => (
                      <li key={t} className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-md">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <ProjectModal
        project={selectedProject}
        originOffset={originOffset}
        onClose={closeModal}
        onClosed={() => setIsClosing(false)}
        onPrev={prevProject}
        onNext={nextProject}
        hasMultiple={list.length > 1}
      />
    </Panel>
  )
}
