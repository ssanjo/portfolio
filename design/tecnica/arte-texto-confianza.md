# Paquete arte-texto-confianza (prueba, rama prueba/arte-texto-ascii)

Paquete local del usuario que convierte imágenes en arte ASCII eligiendo cada carácter por su forma. Versión 0.0.1-provisional: la API puede cambiar. Está instalado en el proyecto (`node_modules/arte-texto-confianza`). **No se modifica ni se sustituye por otra librería.**

## API
ESM con tipos TypeScript, sin dependencias.

```ts
import { convertir, aArteTexto, desdeRGBA, OPCIONES_POR_DEFECTO, ESTILOS_PAQUETE,
  type OpcionesArte, type ImagenGris, type ResultadoTexto } from 'arte-texto-confianza';
```

- Entrada: `ImagenGris = { w, h, lum: Float32Array }`, luminancia 0..1 por píxel, fila a fila.
- `desdeRGBA(datos, w, h)`: pasa píxeles RGBA (`ImageData.data` de un canvas, o el buffer RGBA de sharp/pngjs en Node) a luminancia. El paquete **no** decodifica PNG/JPG: hay que obtener antes los píxeles.
- `convertir(img, opciones?)` → `{ text, chars, rejilla }`. `text` con saltos de línea; `chars` un carácter por celda; `rejilla = { C, R, cw, chh, y0 }`, la geometría de las celdas en píxeles de la imagen.
- `aArteTexto(img, opciones?)` → solo el texto.
- Opciones (todas opcionales): `cols` (90), `estilo` (`shape`, `forma-tono`, `meas`, `r10`, `r70`, `edge`), `pre` (cadena de preprocesados, por defecto `tramar(fs)>bordes(0.15)`; `ninguno` para no preprocesar), `fondo` (`term` = texto claro sobre oscuro; `paper` = texto oscuro sobre claro; elegir según cómo se muestre, si no sale invertido), `contraste` (−50..80), `realce` (1..3), `pesoTono` (solo `forma-tono`).
- Síncrono y puro. Una imagen de ~720 px a 90 columnas tarda milisegundos; para imágenes muy grandes o en tiempo real, Web Worker o reducir antes.
- Preprocesados disponibles para `pre`: `contraste`, `gamma`, `niveles`, `ecualizar`, `clahe`, `suavizar`, `mediana`, `bilateral`, `enfocar`, `bordes`, `tramar(fs|atk|bayer|none)`, encadenados con `>`.

## Cómo mostrarlo
- Fuente monoespaciada: **JetBrains Mono**, con la que se midieron los glifos.
- Celda el doble de alta que de ancha: con JetBrains Mono (ancho ≈ 0,6 em), `line-height: 1.2`, `white-space: pre`, `letter-spacing: 0`.
- Colores coherentes con `fondo`: `term` → texto claro sobre oscuro; `paper` → al revés.

## Lo que el usuario ha probado y pedido (2026-12-03)
- Configuración elegida para probar: **`estilo: 'forma-tono'` + `pre: 'tramar(fs)>bordes(0.15)'`**, `fondo: 'paper'` en el tema claro.
- «haz que el blanco no sea ningún carácter»: con `paper` y el tramado, el papel blanco sale lleno de `:`. Solución usada (fuera del paquete): tras `convertir`, recorrer `rejilla` y dejar como espacio cada celda cuya zona de la imagen sea toda blanca (luminancia ≥ 0,98). Ejemplo en `src/prueba-ascii/PruebaAscii.tsx` (función `vaciarBlanco`).
