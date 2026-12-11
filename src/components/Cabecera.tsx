export default function Cabecera({ titulo, descripcion }: { titulo: string; descripcion: string }) {
  return <header className="admin-cabecera"><h1>{titulo}</h1><p>{descripcion}</p></header>
}
