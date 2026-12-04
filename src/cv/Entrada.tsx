import type { ReactNode } from 'react'
import estilos from './Cv.module.css'

type Props = {
  titulo: ReactNode
  detalle?: ReactNode
  fechas?: string
  vinetas?: string[]
}

/** Bloque estilo Harvard: título a la izquierda, fechas a la derecha y viñetas debajo. */
export function Entrada({ titulo, detalle, fechas, vinetas }: Props) {
  return (
    <div className={estilos.entrada}>
      <div className={estilos.linea}>
        <p className={estilos.tituloEntrada}>
          {titulo}
          {detalle && <span className={estilos.detalle}> · {detalle}</span>}
        </p>
        {fechas && <p className={estilos.fechas}>{fechas}</p>}
      </div>
      {vinetas && vinetas.length > 0 && (
        <ul className={estilos.vinetas}>
          {vinetas.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
