import { contatos, textos } from '../dados'

function Contato() {
  return (
    <section id="contato" className="secao secao-clara">
      <div className="container">
        <h2 className="titulo-secao">{textos.secoes.contato}</h2>
        <ul className="lista-contatos">
          {contatos.map((contato) => (
            <li key={contato.id}>
              <strong>{contato.nome}: </strong>
              <a href={contato.href} target="_blank" rel="noreferrer">{contato.texto}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contato
