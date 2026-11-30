import { pessoa, textos } from '../dados'

function Rodape() {
  return (
    <footer className="rodape">
      <p>
        {textos.rodape.copyright} {new Date().getFullYear()} {pessoa.nome}{' '}
        {textos.rodape.separador} {pessoa.cidade}
      </p>
    </footer>
  )
}

export default Rodape
