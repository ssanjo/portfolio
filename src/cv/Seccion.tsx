import type { ReactNode } from 'react'
import estilos from './Cv.module.css'

type Props = { titulo: string; extra?: ReactNode; children: ReactNode }

/** Sección del CV. `extra` va a la derecha del título, en la misma línea. */
export function Seccion({ titulo, extra, children }: Props) {
  return (
    <section className={estilos.seccion}>
      <h2 className={estilos.tituloSeccion}>
        <span>{titulo}</span>
        {extra && <span className={estilos.extra}>{extra}</span>}
      </h2>
      {children}
    </section>
  )
}
