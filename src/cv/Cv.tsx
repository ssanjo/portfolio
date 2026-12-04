import perfil from '../data/perfil.json'
import { Asociaciones } from './Asociaciones'
import { Cabecera } from './Cabecera'
import { Experiencia } from './Experiencia'
import { Formacion } from './Formacion'
import { Habilidades } from './Habilidades'
import { Otros } from './Otros'
import { Proyectos } from './Proyectos'
import estilos from './Cv.module.css'

/** Web del portfolio (basics.url) cuando esté publicada; mientras, el perfil de GitHub. */
const basicos: typeof perfil.basics & { url?: string } = perfil.basics
const masProyectos =
  basicos.url ?? perfil.basics.profiles.find((p) => p.network === 'GitHub')?.url ?? ''

export function Cv() {
  return (
    <main className={estilos.cv}>
      <Cabecera basicos={perfil.basics} />
      <Formacion estudios={perfil.education} />
      <Proyectos proyectos={perfil.projects} masProyectos={masProyectos} />
      <Asociaciones voluntariados={perfil.volunteer} />
      <Experiencia trabajos={perfil.work} />
      <Habilidades habilidades={perfil.skills} idiomas={perfil.languages} />
      <Otros logros={perfil.awards} intereses={perfil.interests} />
    </main>
  )
}
