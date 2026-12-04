import type { Voluntariado } from './tipos'
import { rango } from './fechas'
import { Entrada } from './Entrada'
import { Seccion } from './Seccion'

type Props = { voluntariados: Voluntariado[] }

/** Cargos en asociaciones, aparte de la experiencia laboral para que no parezcan un empleo. */
export function Asociaciones({ voluntariados }: Props) {
  return (
    <Seccion titulo="Asociaciones">
      {voluntariados.map((v) => (
        <Entrada
          key={v.organization}
          titulo={v.position}
          detalle={v.organization}
          fechas={rango(v.startDate)}
          vinetas={v.highlights}
        />
      ))}
    </Seccion>
  )
}
