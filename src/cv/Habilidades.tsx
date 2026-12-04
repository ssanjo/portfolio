import type { Habilidad, Idioma } from './tipos'
import { Seccion } from './Seccion'
import estilos from './Cv.module.css'

type Props = { habilidades: Habilidad[]; idiomas: Idioma[] }

/** Caracteres que caben en una línea del CV; dos grupos cortos comparten línea. */
const CARACTERES_POR_LINEA = 90

/** "Nativo" → "nativo"; "B2" se queda igual. */
function nivel(fluency: string): string {
  return /^[A-ZÁÉÍÓÚ][a-záéíóúñ]/.test(fluency) ? fluency.charAt(0).toLowerCase() + fluency.slice(1) : fluency
}

export function Habilidades({ habilidades, idiomas }: Props) {
  const grupos = [
    ...habilidades.map((h) => ({ nombre: h.name, texto: h.keywords.join(', ') })),
    { nombre: 'Idiomas', texto: idiomas.map((i) => `${i.language} ${nivel(i.fluency)}`).join(', ') },
  ]
  const largo = (g: (typeof grupos)[number]) => g.nombre.length + g.texto.length + 2
  const lineas: (typeof grupos)[] = []
  for (const g of grupos) {
    const ultima = lineas.at(-1)
    if (ultima && ultima.length === 1 && largo(ultima[0]) + largo(g) + 3 <= CARACTERES_POR_LINEA) ultima.push(g)
    else lineas.push([g])
  }
  return (
    <Seccion titulo="Habilidades e idiomas">
      <ul className={estilos.lista}>
        {lineas.map((linea) => (
          <li key={linea[0].nombre}>
            {linea.map((g, i) => (
              <span key={g.nombre}>
                {i > 0 && ' · '}
                <strong>{g.nombre}:</strong> {g.texto}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
