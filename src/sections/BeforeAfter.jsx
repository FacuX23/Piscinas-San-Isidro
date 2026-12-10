import Panel from '../components/Panel'
import SplitText from '../components/SplitText'
import ComparisonSlider from '../components/ComparisonSlider'
import { photos } from '../data/images'
import piscinaBefore from '../data/piscina-before.jpg'

// Comparador antes / después con colores reales (sin filtro blanco y negro).
const AFTER = photos.house
const BEFORE = piscinaBefore

export default function BeforeAfter() {
  return (
    <Panel id="reformas" tone="dark">
      <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] md:items-center md:gap-14">
        <div>
          <SplitText
            text="De la pileta cansada a la que querés mostrar."
            className="text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.98] text-balance font-semibold tracking-[-0.03em] [font-stretch:88%]"
          />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-espuma/75">
            Venecitas rotas, filtraciones, bordes gastados. Renovamos el revestimiento, impermeabilizamos y actualizamos los equipos sin rehacer toda la obra.
          </p>
          <ul className="mt-6 space-y-2 text-espuma/90">
            {['Cambio de revestimiento', 'Impermeabilización', 'Bordes y solárium nuevos', 'Iluminación LED y automatización'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-sol" />
                {t}
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            className="mt-8 inline-flex rounded-full bg-sol px-6 py-3.5 font-semibold text-profunda transition-colors hover:bg-white"
          >
            Consultar por una reforma
          </a>
        </div>

        <ComparisonSlider
          beforeImage={BEFORE}
          afterImage={AFTER}
          beforeAlt="Pileta antes de la reforma"
          afterAlt="Pileta reformada"
          showLabels
          labelText={{ before: 'Antes', after: 'Después' }}
          autoAnimate
          enableInertia
          dividerWidth={3}
          handleSize={48}
          className="aspect-[4/3] md:aspect-[16/11]"
        />
      </div>
    </Panel>
  )
}
