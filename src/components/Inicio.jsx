import { pessoa, textos } from '../dados'

function Inicio() {
  return (
    <section id="inicio" className="secao inicio">
      <div className="container inicio-conteudo">
        <div className="inicio-texto">
          <h1>{pessoa.nome}</h1>
          <h2>{pessoa.titulo}</h2>
          <p>{pessoa.frase}</p>
          <div className="botoes">
            <a href="#projetos" className="botao">{textos.inicio.botaoProjetos}</a>
            <a href="#contato" className="botao botao-secundario">
              {textos.inicio.botaoContato}
            </a>
          </div>
        </div>
        <img className="foto" src={pessoa.foto} alt={pessoa.altFoto} />
      </div>
    </section>
  )
}

export default Inicio
