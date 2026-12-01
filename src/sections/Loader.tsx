import './Loader.css'

export default function Loader({ done }: { done: boolean }) {
  return (
    <div className={`loader${done ? ' loader--out' : ''}`} aria-hidden={done} role="status">
      <div className="loader__ring" />
      <div className="loader__mark" />
      <span className="loader__sr">Carregando</span>
    </div>
  )
}
