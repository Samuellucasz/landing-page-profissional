import { trajetoria, textos } from '../dados'

function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <div className="container">
        <h2 className="titulo-secao">{textos.secoes.trajetoria}</h2>
        <ol className="linha-tempo">
          {trajetoria.map((marco) => (
            <li key={marco.id}>
              <span className="ano">{marco.ano}</span>
              <h3>{marco.titulo}</h3>
              <p>{marco.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Trajetoria
