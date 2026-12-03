import { useEffect, useRef, useState } from 'react'
import { convertir, desdeRGBA, type ImagenGris, type ResultadoTexto } from 'arte-texto-confianza'
import perfil from '../data/perfil.json'
import estilos from './PruebaAscii.module.css'

const ANCHO = 720
const ALTO = 400
const COLUMNAS = 90
const OPCIONES = {
  cols: COLUMNAS,
  estilo: 'forma-tono',
  pre: 'tramar(fs)>bordes(0.15)',
  fondo: 'paper',
} as const

/** Dibuja la imagen de origen: una esfera iluminada y el apellido, en negro sobre blanco. */
function dibujarOrigen(ctx: CanvasRenderingContext2D, rotulo: string): void {
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, ANCHO, ALTO)

  const luz = ctx.createRadialGradient(150, 120, 10, 190, 170, 140)
  luz.addColorStop(0, '#e8e8e8')
  luz.addColorStop(1, '#000')
  ctx.fillStyle = luz
  ctx.beginPath()
  ctx.arc(190, 170, 130, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#000'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '900 120px Unbounded, sans-serif'
  ctx.fillText(rotulo, 340, 230, ANCHO - 360)
}

/** Luminancia a partir de la cual un píxel cuenta como papel blanco. */
const UMBRAL_BLANCO = 0.98

/**
 * Deja en blanco (espacio) las celdas cuya zona de la imagen es toda papel.
 * Así el blanco no lleva ningún carácter sin tocar las opciones del paquete:
 * el tramado por defecto rellena el blanco con «:» cuando el fondo es «paper».
 */
function vaciarBlanco(img: ImagenGris, res: ResultadoTexto): string {
  const { C, R, cw, chh, y0 } = res.rejilla
  const filas: string[] = []
  for (let r = 0; r < R; r++) {
    let fila = ''
    for (let c = 0; c < C; c++) {
      const x0 = Math.floor(c * cw)
      const x1 = Math.min(img.w, Math.ceil((c + 1) * cw))
      const ya = Math.max(0, Math.floor(y0 + r * chh))
      const yb = Math.min(img.h, Math.ceil(y0 + (r + 1) * chh))
      let todoBlanco = true
      for (let y = ya; y < yb && todoBlanco; y++) {
        for (let x = x0; x < x1; x++) {
          if (img.lum[y * img.w + x] < UMBRAL_BLANCO) {
            todoBlanco = false
            break
          }
        }
      }
      fila += todoBlanco ? ' ' : res.chars[r * C + c]
    }
    filas.push(fila)
  }
  return filas.join('\n') + '\n'
}

export function PruebaAscii() {
  const lienzo = useRef<HTMLCanvasElement>(null)
  const [arte, setArte] = useState('')
  const [info, setInfo] = useState('')
  const rotulo = perfil.basics.name.split(' ').at(-1)?.toUpperCase() ?? ''

  useEffect(() => {
    const canvas = lienzo.current
    if (!canvas) return
    let cancelado = false
    document.fonts.load('900 120px Unbounded').then(() => {
      if (cancelado) return
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      dibujarOrigen(ctx, rotulo)
      const { data } = ctx.getImageData(0, 0, ANCHO, ALTO)
      const inicio = performance.now()
      const img = desdeRGBA(data, ANCHO, ALTO)
      const res = convertir(img, OPCIONES)
      const texto = vaciarBlanco(img, res)
      const ms = performance.now() - inicio
      setArte(texto)
      setInfo(`${res.rejilla.C} × ${res.rejilla.R} caracteres · ${OPCIONES.estilo} · ${OPCIONES.pre} · ${ms.toFixed(1)} ms`)
    })
    return () => {
      cancelado = true
    }
  }, [rotulo])

  return (
    <main className={estilos.pagina}>
      <h1 className={estilos.titulo}>Prueba de arte-texto-confianza</h1>
      <p className={estilos.nota}>
        Una imagen dibujada en un canvas y convertida a texto con estilo «forma-tono» (peso del
        tono por defecto, 0,5), preprocesado «tramar(fs)&gt;bordes(0.15)» y fondo «paper». Las celdas que son todo papel blanco se dejan vacías.
      </p>
      <div className={estilos.pareja}>
        <figure className={estilos.figura}>
          <canvas
            ref={lienzo}
            width={ANCHO}
            height={ALTO}
            className={estilos.origen}
            aria-label={`Imagen de origen: una esfera y el texto ${rotulo}`}
          />
          <figcaption>Imagen de origen</figcaption>
        </figure>
        <figure className={estilos.figura}>
          <pre className={estilos.arte} role="img" aria-label={`Arte ASCII de una esfera y el texto ${rotulo}`}>
            {arte}
          </pre>
          <figcaption>{info || 'Convirtiendo…'}</figcaption>
        </figure>
      </div>
    </main>
  )
}
