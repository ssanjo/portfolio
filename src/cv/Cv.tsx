import perfil from '../data/perfil.json'
import { Cabecera } from './Cabecera'
import { Experiencia } from './Experiencia'
import { Formacion } from './Formacion'
import { Habilidades } from './Habilidades'
import { Otros } from './Otros'
import { Proyectos } from './Proyectos'
import estilos from './Cv.module.css'

export function Cv() {
  return (
    <main className={estilos.cv}>
      <Cabecera basicos={perfil.basics} />
      <Formacion estudios={perfil.education} />
      <Proyectos proyectos={perfil.projects} />
      <Experiencia trabajos={perfil.work} voluntariados={perfil.volunteer} />
      <Habilidades habilidades={perfil.skills} idiomas={perfil.languages} />
      <Otros logros={perfil.awards} intereses={perfil.interests} />
    </main>
  )
}
