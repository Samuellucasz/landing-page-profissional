import { textos } from '../dados'

function CardProjeto({ projeto }) {
  return (
    <article className="cartao cartao-projeto">
      <img src={projeto.imagem} alt={projeto.altImagem} />
      <div className="cartao-corpo">
        <h3>{projeto.nome}</h3>
        <p>{projeto.descricao}</p>
        <ul className="etiquetas">
          {projeto.tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        <div className="links">
          <a href={projeto.github} target="_blank" rel="noreferrer">
            {textos.projeto.codigoGithub}
          </a>
          {projeto.online && (
            <a href={projeto.online} target="_blank" rel="noreferrer">
              {textos.projeto.online}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default CardProjeto
