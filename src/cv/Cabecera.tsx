import type { Basicos } from './tipos'
import { urlCorta } from './fechas'
import estilos from './Cv.module.css'

type Props = { basicos: Basicos }

export function Cabecera({ basicos }: Props) {
  const contactos = [
    { texto: basicos.email, href: `mailto:${basicos.email}` },
    { texto: basicos.emailPersonal, href: `mailto:${basicos.emailPersonal}` },
    ...basicos.profiles.map((p) => ({ texto: urlCorta(p.url), href: p.url })),
  ]
  return (
    <header className={estilos.cabecera}>
      <h1 className={estilos.nombre}>{basicos.name}</h1>
      <p className={estilos.subtitulo}>
        {basicos.label} · {basicos.location.city}
      </p>
      <p className={estilos.contacto}>
        {contactos.map((c, i) => (
          <span key={c.href}>
            {i > 0 && ' · '}
            <a href={c.href}>{c.texto}</a>
          </span>
        ))}
      </p>
    </header>
  )
}
