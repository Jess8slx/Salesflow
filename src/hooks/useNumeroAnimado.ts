import { useEffect, useRef, useState } from 'react'
// Devuelve un número que "cuenta" hasta el objetivo cada vez que este cambia
export function useNumeroAnimado(objetivo: number, duracion = 600) {
  const [valor, setValor] = useState(0)
  const mostrado = useRef(0)
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (reducido) return
    const inicio = mostrado.current
    const t0 = performance.now()
    let cuadro = 0
    const paso = (ahora: number) => {
      const avance = Math.min((ahora - t0) / duracion, 1)
      mostrado.current = inicio + (objetivo - inicio) * (1 - Math.pow(1 - avance, 3))
      setValor(mostrado.current)
      if (avance < 1) cuadro = requestAnimationFrame(paso)
    }
    cuadro = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(cuadro)
  }, [objetivo, duracion, reducido])
  return reducido ? objetivo : valor
}
