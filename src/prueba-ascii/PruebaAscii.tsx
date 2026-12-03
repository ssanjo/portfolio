import { useEffect, useRef, useState } from 'react'
import { convertir, desdeRGBA } from 'arte-texto-confianza'
import perfil from '../data/perfil.json'
import estilos from './PruebaAscii.module.css'

const ANCHO = 720
const ALTO = 400
const COLUMNAS = 90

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
      const res = convertir(desdeRGBA(data, ANCHO, ALTO), { cols: COLUMNAS, fondo: 'paper' })
      const ms = performance.now() - inicio
      setArte(res.text)
      setInfo(`${res.rejilla.C} × ${res.rejilla.R} caracteres · estilo shape · ${ms.toFixed(1)} ms`)
    })
    return () => {
      cancelado = true
    }
  }, [rotulo])

  return (
    <main className={estilos.pagina}>
      <h1 className={estilos.titulo}>Prueba de arte-texto-confianza</h1>
      <p className={estilos.nota}>
        Una imagen dibujada en un canvas y convertida a texto con las opciones por defecto, salvo
        fondo «paper».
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
