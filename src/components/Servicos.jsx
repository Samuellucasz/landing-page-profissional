import { servicos, textos } from '../dados'

function Servicos() {
  return (
    <section id="servicos" className="secao secao-clara">
      <div className="container">
        <h2 className="titulo-secao">{textos.secoes.servicos}</h2>
        <div className="grade">
          {servicos.map((servico) => (
            <article key={servico.id} className="cartao">
              <h3>{servico.nome}</h3>
              <p>{servico.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Servicos
