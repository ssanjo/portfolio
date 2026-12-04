import type { ReactNode } from 'react'
import estilos from './Cv.module.css'

type Props = { titulo: string; children: ReactNode }

export function Seccion({ titulo, children }: Props) {
  return (
    <section className={estilos.seccion}>
      <h2 className={estilos.tituloSeccion}>{titulo}</h2>
      {children}
    </section>
  )
}
