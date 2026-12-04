import perfil from '../data/perfil.json'

export type Perfil = typeof perfil
export type Basicos = Perfil['basics']
export type Trabajo = Perfil['work'][number]
export type Voluntariado = Perfil['volunteer'][number]
export type Estudio = Perfil['education'][number]
export type Proyecto = Perfil['projects'][number]
export type Habilidad = Perfil['skills'][number]
export type Idioma = Perfil['languages'][number]
export type Logro = Perfil['awards'][number]
export type Titulo = Perfil['certificates'][number]
export type Interes = Perfil['interests'][number]
