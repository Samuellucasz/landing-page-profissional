import { pessoa, textos } from '../dados'

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container">
        <h2 className="titulo-secao">{textos.secoes.sobre}</h2>
        <p className="texto-sobre">{pessoa.sobre}</p>
      </div>
    </section>
  )
}

export default Sobre
