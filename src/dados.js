export const pessoa = {
  nome: 'Samuel Lucas',
  titulo: 'Técnico em Informática',
  frase: 'Desenvolvedor com foco em criar interfaces modernas, intuitivas e soluções eficientes para problemas reais.',
  foto: '/img/minha_foto.png',
  altFoto: 'Foto de Samuel Lucas',
  cidade: 'Alexandria - RN',
  sobre:
    'Sou Samuel Lucas, moro em Alexandria (RN) e estudo no curso Técnico Integrado em Informática do IFRN, no campus Pau dos Ferros. Embora tenha interesse especial por hardware, também gosto de criar páginas e sistemas web. Meu objetivo é cursar Análise e Desenvolvimento de Sistemas no IFRN e conquistar uma oportunidade de estágio ou emprego na área de informática para aprender na prática e crescer profissionalmente.',
}

export const textos = {
  navegacao: 'Menu principal',
  secoes: {
    sobre: 'Sobre mim',
    servicos: 'Serviços',
    habilidades: 'Habilidades',
    projetos: 'Projetos',
    trajetoria: 'Trajetória',
    contato: 'Contato',
  },
  inicio: {
    botaoProjetos: 'Ver projetos',
    botaoContato: 'Entrar em contato',
  },
  tema: {
    claro: 'Alternar para tema claro',
    escuro: 'Alternar para tema escuro',
    iconeClaro: '☼',
    iconeEscuro: '◐',
  },
  projeto: {
    codigoGithub: 'Código no GitHub',
    online: 'Ver online',
  },
  rodape: {
    copyright: '©',
    separador: '·',
  },
}

export const menu = [
  { id: 1, texto: 'Início', href: '#inicio' },
  { id: 2, texto: 'Sobre', href: '#sobre' },
  { id: 3, texto: 'Serviços', href: '#servicos' },
  { id: 4, texto: 'Habilidades', href: '#habilidades' },
  { id: 5, texto: 'Projetos', href: '#projetos' },
  { id: 6, texto: 'Trajetória', href: '#trajetoria' },
  { id: 7, texto: 'Contato', href: '#contato' },
]

export const servicos = [
  { id: 1, nome: 'Criação de sites e softwares', descricao: 'Sites, softwares e landing pages responsivos, rápidos e fáceis de usar.' },
  { id: 2, nome: 'Manutenção de computadores', descricao: 'Limpeza, formatação, troca e conserto de peças e otimização do desempenho.' },
  { id: 3, nome: 'Redes', descricao: 'Configuração de roteadores, Wi-Fi e redes domésticas ou de pequenos escritórios.' },
  { id: 4, nome: 'Suporte técnico', descricao: 'Ajuda com instalação de programas, backup e solução de problemas do dia a dia.' },
]

export const habilidades = [
  { id: 1, grupo: 'Desenvolvimento', itens: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'SQL'] },
  { id: 2, grupo: 'Infraestrutura', itens: ['Redes de computadores', 'Montagem e manutenção', 'Eletricidade e eletrônica', 'Windows e Linux', 'Banco de dados'] },
  { id: 3, grupo: 'Ferramentas', itens: ['Git e GitHub', 'VS Code', 'Vite', 'Vercel', 'PostgreSQL', 'Cisco Packet Tracer'] },
  { id: 4, grupo: 'Produtividade e escritório', itens: ['Word', 'Excel', 'PowerPoint'] },
  { id: 5, grupo: 'Idiomas', itens: ['Português (nativo)', 'Inglês (básico)', 'Espanhol (básico)'] },
  { id: 6, grupo: 'Comportamentais', itens: ['Trabalho em equipe', 'Boa comunicação', 'Organização', 'Vontade de aprender'] },
]

export const projetos = [
  {
    id: 1,
    nome: 'Biblioteca Escolar',
    descricao: 'Sistema que gerencia um acervo de livros e usuários de uma biblioteca, permitindo o controle de empréstimos, devoluções e consultas.',
    tecnologias: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'API REST'],
    imagem: '/img/Biblioteca_Escolar.png',
    altImagem: 'Logo da Biblioteca Escolar',
    github: 'https://github.com/Biblioteca-escolar/Biblioteca-Escolar',
  },
  {
    id: 2,
    nome: 'StockFlow',
    descricao: 'Sistema para gerenciar o estoque de uma loja, permitindo o controle de entradas, saídas e saldo de produtos.',
    tecnologias: ['React', 'Vite', 'React Router', 'Axios', 'CSS', 'Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'API REST'],
    imagem: '/img/StockFlow.png',
    altImagem: 'Logo do StockFlow',
    github: 'https://github.com/orgs/Projeto-StockFlow/repositories',
  },
  {
    id: 3,
    nome: 'Achados e Perdidos IFRN',
    descricao: 'Front-end de um sistema para registrar, excluir, editar e consultar objetos achados e perdidos no campus, consumindo uma API.',
    tecnologias: ['React', 'Vite', 'React Router', 'Axios', 'CSS'],
    imagem: '/img/Achados_E_Perdidos.png',
    altImagem: 'Tela do sistema Achados e Perdidos com a lista de objetos cadastrados',
    github: 'https://github.com/Samuellucasz/Achados-e-Perdidos'
  },
  {
    id: 5,
    nome: 'Calculadora de IMC',
    descricao: 'Aplicação em React que calcula o Índice de Massa Corporal (IMC) com base no peso e na altura informados.',
    tecnologias: ['React', 'Vite', 'HTML', 'CSS'],
    imagem: '/img/Calculadora_De_IMC.png',
    altImagem: 'Tela da calculadora de IMC com campos para peso e altura',
    github: 'https://github.com/Samuellucasz/Calculadora-de-IMC'
  },
  {
    id: 6,
    nome: 'Lista de usuários',
    descricao: 'Aplicação em React que consulta uma API e exibe uma lista de usuários e suas informações.',
    tecnologias: ['React', 'Vite', 'Axios', 'CSS'],
    imagem: '/img/Lista-Users.png',
    altImagem: 'Tela inicial do projeto Lista-Users, mostrando uma lista de usuários com suas respectivas informações',
    github: 'https://github.com/Samuellucasz/Lista-Users',
  },
  {
    id: 7,
    nome: 'Lista de estados',
    descricao: 'Aplicação em React que exibe uma lista de estados e suas informações.',
    tecnologias: ['React', 'Vite', 'Axios', 'CSS'],
    imagem: '/img/Lista-Estados.png',
    altImagem: 'Tela inicial do projeto Lista-Estados, mostrando uma lista de estados com suas respectivas informações',
    github: 'https://github.com/Samuellucasz/Lista-Estados',
  },
  {
    id: 8,
    nome: 'Cursos do Campus Pau dos Ferros',
    descricao: 'Página em React com informações e descrições dos cursos oferecidos no campus Pau dos Ferros.',
    tecnologias: ['React', 'Vite', 'React Router', 'CSS'],
    imagem: '/img/Cursos_do_Campus_PDF.png',
    altImagem: 'Tela inicial do projeto Cursos-do-Campus-PDF, mostrando os cursos oferecidos no campus Pau dos Ferros com suas respectivas descrições',
    github: 'https://github.com/Samuellucasz/Cursos-do-Campus-PDF',
  },
  {
    id: 9,
    nome: 'API Escolar DB',
    descricao: 'Uma API para gerenciar informações escolares.',
    tecnologias: ['Python', 'SQLite', 'FastAPI', 'API REST'],
    imagem: '/img/API_Escolar_DB.png',
    altImagem: 'Tela inicial do projeto API-Escolar-DB, mostrando a interface da API para gerenciar informações escolares',
    github: 'https://github.com/Samuellucasz/Api-Escolar-DB',
  }
]

export const trajetoria = [
  { id: 1, ano: '1º ano', titulo: 'Fundamentos da informática', texto: 'Estudei informática básica e pacote Office, eletricidade, HTML e CSS. Também tive minha primeira introdução à programação com Python.' },
  { id: 2, ano: '2º ano', titulo: 'Hardware, redes e banco de dados', texto: 'Aprendi montagem de computadores, redes de computadores, eletrônica analógica e digital, banco de dados e programação orientada a objetos com Python.' },
  { id: 3, ano: '3º ano', titulo: 'Desenvolvimento e integração', texto: 'Estudei JavaScript e React, manutenção de computadores, infraestrutura de redes, desenvolvimento de software e programação com acesso a banco de dados, incluindo APIs.' },
  { id: 4, ano: '4º ano', titulo: 'Conclusão do curso técnico', texto: 'Atualmente, estou concluindo o curso Técnico Integrado em Informática no IFRN, aprimorando os conhecimentos adquiridos ao longo da formação.' },
  { id: 5, ano: 'Próximo passo', titulo: 'Mercado de trabalho e formação superior', texto: 'Busco minha primeira oportunidade de estágio ou emprego na área de informática e pretendo cursar Análise e Desenvolvimento de Sistemas no IFRN.' },
]

export const contatos = [
  { id: 1, nome: 'E-mail', texto: 'samulucassantosoliveira@gmail.com'},
  { id: 2, nome: 'GitHub', texto: 'github.com/Samuellucasz', href: 'https://github.com/Samuellucasz' },
  { id: 3, nome: 'LinkedIn', texto: 'linkedin.com/in/samuel-lucasz', href: 'https://linkedin.com/in/samuel-lucasz' },
]
