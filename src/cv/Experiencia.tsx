import type { Trabajo, Voluntariado } from './tipos'
import { rango } from './fechas'
import { Entrada } from './Entrada'
import { VINETAS_POR_TRABAJO } from './recorte'
import { Seccion } from './Seccion'

type Props = { trabajos: Trabajo[]; voluntariados: Voluntariado[] }

/** Voluntariado primero (es lo más técnico); los trabajos sin fecha no entran en el CV. */
export function Experiencia({ trabajos, voluntariados }: Props) {
  return (
    <Seccion titulo="Experiencia">
      {voluntariados.map((v) => (
        <Entrada
          key={v.organization}
          titulo={v.position}
          detalle={v.organization}
          fechas={rango(v.startDate)}
          vinetas={v.highlights}
        />
      ))}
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
