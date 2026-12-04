const MESES = ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sep.', 'oct.', 'nov.', 'dic.']

/** "2025" → "2025"; "2025-09" o "2025-09-14" → "sep. 2025". */
export function fecha(iso?: string): string {
  if (!iso) return ''
  const [anio, mes] = iso.split('-')
  return mes ? `${MESES[Number(mes) - 1]} ${anio}` : anio
}

/** Rango de fechas; si inicio y fin coinciden, una sola. Sin fin: "actualidad". */
export function rango(inicio?: string, fin?: string): string {
  if (!inicio) return fecha(fin)
  if (!fin) return `${fecha(inicio)} – actualidad`
  if (inicio === fin) return fecha(inicio)
  return `${fecha(inicio)} – ${fecha(fin)}`
}

/** Quita protocolo y barra final, y deshace el %-encoding para enseñar la URL. */
export function urlCorta(url: string): string {
  return decodeURI(url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

/** Solo años: "2026-03" y "2026-05" → "2026"; "2024" y "2026" → "2024 – 2026". */
export function anios(inicio?: string, fin?: string): string {
  const a = inicio?.slice(0, 4) ?? ''
  const b = fin?.slice(0, 4)
  return b && b !== a ? `${a} – ${b}` : a
}
