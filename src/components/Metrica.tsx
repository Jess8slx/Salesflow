import { useNumeroAnimado } from '../hooks/useNumeroAnimado'
type Props = { titulo: string; valor: number; formato: (n: number) => string; nota: string }
export default function Metrica({ titulo, valor, formato, nota }: Props) {
  const mostrado = useNumeroAnimado(valor)
  return (
    <div className="metrica">
      <p className="metrica-titulo">{titulo}</p>
      <p className="metrica-valor">{formato(mostrado)}</p>
      <p className="metrica-nota">{nota}</p>
    </div>
  )
}
