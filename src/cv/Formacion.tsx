import type { Estudio } from './tipos'
import { rango } from './fechas'
import { Entrada } from './Entrada'
import { Seccion } from './Seccion'

type Props = { estudios: Estudio[] }

export function Formacion({ estudios }: Props) {
  return (
    <Seccion titulo="Formación">
      {estudios.map((e) => (
        <Entrada
          key={e.institution}
          titulo={`${e.studyType} en ${e.area}`}
          detalle={e.institution}
          fechas={rango(e.startDate, e.endDate)}
        />
      ))}
    </Seccion>
  )
}
