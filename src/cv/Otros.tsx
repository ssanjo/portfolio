import type { Interes, Logro } from './tipos'
import { fecha } from './fechas'
import { AGRUPAR_LOGROS_ANTES_DE } from './recorte'
import { Seccion } from './Seccion'
import estilos from './Cv.module.css'

type Props = { logros: Logro[]; intereses: Interes[] }

/** Años de un logro repetido: el summary empieza por «En 2024 y 2025…». Si no, la fecha. */
function cuando(l: Logro): string {
  return l.summary?.match(/^En ([^;.]+)/)?.[1] ?? fecha(l.date)
}

/** Los títulos no salen aparte: el Goethe va en Idiomas y Locked Shields ya está en logros. */
export function Otros({ logros, intereses }: Props) {
  const recientes = logros.filter((l) => l.date >= AGRUPAR_LOGROS_ANTES_DE)
  const anteriores = logros.filter((l) => l.date < AGRUPAR_LOGROS_ANTES_DE)
  return (
    <Seccion titulo="Logros e intereses">
      <ul className={estilos.vinetas}>
        {recientes.map((l) => (
          <li key={l.title}>
            {l.title}
            {l.awarder ? ` · ${l.awarder}, ${cuando(l)}` : ` · ${cuando(l)}`}
          </li>
        ))}
        {anteriores.length > 0 && (
          <li>
            Antes de la universidad: {anteriores.map((l) => `${l.title} (${fecha(l.date)})`).join('; ')}.
          </li>
        )}
        <li>Intereses: {intereses.map((i) => i.name.toLowerCase()).join(', ')}.</li>
      </ul>
    </Seccion>
  )
}
