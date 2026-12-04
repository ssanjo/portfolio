import type { Proyecto } from './tipos'
import { anios, urlCorta } from './fechas'
import { PROYECTOS_EN_CV, VINETAS_POR_PROYECTO } from './recorte'
import { Entrada } from './Entrada'
import { Seccion } from './Seccion'
import estilos from './Cv.module.css'

type Props = { proyectos: Proyecto[]; masProyectos: string }

export function Proyectos({ proyectos, masProyectos }: Props) {
  return (
    <Seccion
      titulo="Proyectos"
      extra={
        <>
          Más proyectos y detalles en <a href={masProyectos}>{urlCorta(masProyectos)}</a>
        </>
      }
    >
      {proyectos.slice(0, PROYECTOS_EN_CV).map((p, i) => (
        <Entrada
          key={p.name}
          titulo={
            <>
              {p.name}
              <span className={estilos.detalle}> · {p.keywords.join(', ')}</span>
              {p.url && (
                <>
                  <span className={estilos.detalle}> · </span>
                  <a href={p.url} className={estilos.enlace}>
                    {urlCorta(p.url)}
                  </a>
                </>
              )}
            </>
          }
          fechas={anios(p.startDate, p.endDate)}
          vinetas={p.highlights.slice(0, VINETAS_POR_PROYECTO[i] ?? 0)}
        />
      ))}
    </Seccion>
  )
}
