import type { Trabajo } from './tipos'
import { rango } from './fechas'
import { VINETAS_POR_TRABAJO } from './recorte'
import { Entrada } from './Entrada'
import { Seccion } from './Seccion'

type Props = { trabajos: Trabajo[] }

/** Solo trabajos; los que no tienen fecha no entran en el CV. */
export function Experiencia({ trabajos }: Props) {
  return (
    <Seccion titulo="Experiencia laboral">
      {trabajos
        .filter((t) => t.startDate)
        .map((t) => (
          <Entrada
            key={t.name}
            titulo={t.position}
            detalle={t.name}
            fechas={rango(t.startDate, t.endDate)}
            vinetas={t.highlights?.slice(0, VINETAS_POR_TRABAJO)}
          />
        ))}
    </Seccion>
  )
}
