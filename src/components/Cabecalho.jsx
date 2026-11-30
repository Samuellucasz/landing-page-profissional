import { useEffect, useState } from 'react'
import { pessoa, menu, textos } from '../dados'

function Cabecalho() {
  const [tema, setTema] = useState(() => {
    const temaSalvo = localStorage.getItem('tema')
    return temaSalvo === 'claro' ? 'claro' : 'escuro'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema((temaAtual) => temaAtual === 'escuro' ? 'claro' : 'escuro')
  }

  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <a href="#inicio" className="logo">{pessoa.nome}</a>
        <div className="cabecalho-acoes">
          <nav aria-label={textos.navegacao}>
            <ul className="menu">
              {menu.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.texto}</a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            className="botao-tema"
            type="button"
            onClick={alternarTema}
            aria-label={tema === 'escuro' ? textos.tema.claro : textos.tema.escuro}
            title={tema === 'escuro' ? textos.tema.claro : textos.tema.escuro}
          >
            <span aria-hidden="true">
              {tema === 'escuro' ? textos.tema.iconeClaro : textos.tema.iconeEscuro}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Cabecalho
