/* Conteúdo do portfólio. Todo texto de projeto vem do portfólio anterior (src/content/projects.js),
   que por sua vez cita a origem de cada fato. Nada de número ou depoimento inventado. */

window.PROFILE = {
  nome: 'Jose Jackson',
  cargo: 'UX/UI e Product Designer',
  local: 'Uberlândia, MG',
  coords: '18°55′S 48°17′W',
  email: 'gestaojack@hotmail.com',
  whatsapp: { rotulo: '(34) 98425-9509', url: 'https://wa.me/5534984259509?text=' + encodeURIComponent('Oi, Jack! Vi seu portfólio e quero conversar.') },
  redes: [
    { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/jose-jackson/' },
    { nome: 'Instagram', url: 'https://www.instagram.com/jackdsgn_/' },
    { nome: 'Motion', url: 'https://jackdsgn.github.io/' },
  ],
  marcas: ['Blips', 'Unimed Uberlândia', 'Ideal Distribuidora', 'Dumo', 'Escola Motion Insider', 'RUBRA'],
  disciplinas: [
    { nome: 'UX/UI design', texto: 'Pesquisa, jornada, wireframe, interface e teste com gente de verdade.' },
    { nome: 'Web design', texto: 'Do Figma ao ar, em código ou em Framer, com componentes e tokens.' },
    { nome: '3D interativo', texto: 'Produto modelado em Blender e levado ao navegador, em tempo real ou em quadros renderizados.' },
    { nome: 'Motion design', texto: 'Movimento que guia a atenção: de vinhetas e anúncios a transições de interface.' },
  ],
  ferramentas: ['Figma', 'Framer', 'Blender', 'three.js', 'GSAP', 'After Effects', 'Remotion', 'Claude Code'],
};

/* Os mundos agrupam as fases. A trilha anda de trás para frente: começa no trabalho mais
   recente (Mundo IV) e volta até o começo (Mundo I). O número do mundo segue a cronologia. */
window.WORLDS = [
  { id: 'dimensao', n: 'IV', nome: 'Dimensão', anos: '2026', linha: 'O produto sai da tela plana: 3D e scroll contando a história da máquina.' },
  { id: 'conversao', n: 'III', nome: 'Conversão', anos: '2026', linha: 'Páginas que explicam um produto complexo e levam a pessoa até o contato.' },
  { id: 'pesquisa', n: 'II', nome: 'Pesquisa', anos: '2025', linha: 'Onde as decisões passaram a vir de entrevistas, jornadas e testes com quem usa.' },
  { id: 'interface', n: 'I', nome: 'Interface', anos: '2023 a 2024', linha: 'Onde aprendi a organizar telas: sistemas, componentes e protótipos que aguentam crescer.' },
];

/* impacto: a frase que a fase mostra na trilha (problema e efeito em uma linha, só com fato do case).
   m: mídia disponível em media/<slug>/  (loop = loop.mp4, tall, mobile, fotos = shot-1..N) */
window.PROJECTS = [
  {
    slug: 'cava', mundo: 'dimensao', fase: true,
    titulo: 'CAVA X15-20S', cliente: 'Demonstração · Vuze', ano: 2026, tipo: '3D interativo',
    resumo: 'Página premium de uma miniescavadeira. No lugar do 3D em tempo real, 401 quadros renderizados em Cycles respondem ao scroll, com uma série para desktop e outra para celular.',
    impacto: 'O 3D em tempo real parecia jogo. 401 quadros renderizados deram à máquina cara de foto de produto.',
    papel: ['Direção de arte', 'Render 3D', 'UI design', 'Motion por scroll'],
    stack: ['Blender Cycles', 'Canvas', 'GSAP ScrollTrigger', 'HTML, CSS e JS'],
    fatos: [
      { v: '401', k: 'quadros renderizados que o scroll percorre' },
      { v: '2', k: 'séries de quadros: desktop e celular' },
    ],
    blocos: [
      { t: 'A decisão', p: 'A primeira versão usava three.js e ficou com cara de jogo. Trocar por quadros renderizados em Cycles deu à máquina o aspecto de fotografia de produto, sem perder o controle pelo scroll.' },
      { t: 'O que entra em cena', p: 'Giro completo da máquina, a escavação com o braço em movimento e as especificações de lança e caçamba presas aos pontos certos da imagem. O amarelo da interface vem da pintura da máquina.' },
    ],
    nota: 'CAVA é uma marca fictícia criada para a demonstração. Os dados técnicos vêm da ficha da Vuze.',
    link: { url: 'https://jackdsgn.github.io/cava-vuze-x15/', rotulo: 'Abrir o site' },
    m: { loop: true, tall: true, mobile: true, fotos: 1 },
  },
  {
    slug: 'cut120-explore', mundo: 'dimensao', fase: true,
    titulo: 'Vuze Cut120 Explore', cliente: 'Blips', ano: 2026, tipo: '3D interativo',
    resumo: 'Uma plotter de recorte contada em seis capítulos. O scroll conduz a câmera pelo cabeçote, pela tração e pelo painel, abre a máquina em vista explodida e termina entregando o ângulo para quem visita.',
    impacto: 'A ficha técnica saiu da frente: seis capítulos de scroll mostram cada parte da máquina trabalhando.',
    papel: ['Direção de arte', 'Modelagem 3D', 'UX da narrativa', 'Motion'],
    stack: ['three.js', 'Scroll narrativo', 'TypeScript', 'Blender'],
    fatos: [{ v: '6', k: 'capítulos guiados pelo scroll' }],
    blocos: [
      { t: 'A ideia', p: 'Tirar a ficha técnica da frente. Cada capítulo mostra uma parte da máquina fazendo o que faz: o cabeçote com câmera que lê as marcas de registro, os roletes que conduzem a mídia, o painel de comando.' },
      { t: 'Como se navega', p: 'São seis paradas: o encontro, o recorte, o percurso, o controle, o conjunto e o seu olhar. Na última, a pessoa escolhe a peça e gira o produto. Há uma opção de menos movimento para quem prefere.' },
    ],
    nota: 'O modelo 3D é ilustrativo. Especificações são confirmadas com a equipe comercial.',
    link: { url: 'https://blips-cut120-explore.jjplopes2026.chatgpt.site/', rotulo: 'Abrir a experiência' },
    m: { loop: true, tall: true, mobile: true, fotos: 0 },
  },
  {
    slug: 'blips-locacao', mundo: 'conversao', fase: true,
    titulo: 'Blips Locação', cliente: 'Blips', ano: 2026, tipo: 'Landing page',
    resumo: 'Landing page de máquinas por assinatura: plotters, lasers, DTF e máquinas de sorvete, com instalação, monitoramento remoto e suporte técnico. Desenhada no Figma e levada para HTML e CSS com os mesmos componentes.',
    impacto: 'Do Figma ao HTML com os mesmos componentes: cada mudança tem endereço certo nos dois lados.',
    papel: ['UI design', 'Biblioteca de componentes', 'Implementação'],
    stack: ['Figma', 'HTML', 'CSS'],
    blocos: [
      { t: 'Do Figma ao navegador', p: 'Cada peça do layout existe como componente nomeado no Figma e no código: botões, cartões de produto, pílulas e estatísticas. O que muda em um lado tem endereço certo no outro.' },
      { t: 'A dobra', p: 'O hero ocupa a tela com o forno de esteira Vuze 380 em aço inox e fecha a promessa em uma frase: o negócio cresce com a máquina certa, sem comprar.' },
    ],
    m: { loop: true, tall: true, mobile: true, fotos: 0 },
  },
  {
    slug: 'cut120-produto', mundo: 'conversao', fase: true,
    titulo: 'Vuze Cut120 · Produto', cliente: 'Ideal Distribuidora', ano: 2026, tipo: 'Landing page com 3D',
    resumo: 'Página de produto da plotter de recorte Vuze Cut120 com o modelo 3D integrado: a pessoa gira a máquina e percorre cinco detalhes guiados. O hero usa foto estática para carregar rápido e o 3D entra sob demanda.',
    impacto: 'Foto para carregar rápido, 3D só quando a pessoa pede: a máquina gira e mostra cinco detalhes guiados.',
    papel: ['UX', 'UI design', 'Modelagem 3D', 'Implementação'], stack: ['model-viewer', 'Blender', 'HTML, CSS e JS'],
    fatos: [{ v: '5', k: 'detalhes guiados sobre o modelo 3D' }],
    blocos: [{ t: 'A decisão', p: 'Um único visualizador 3D serve duas seções: uma carga de modelo, um contexto WebGL e continuidade entre a visão geral e os detalhes.' }],
    m: { loop: true, tall: true, mobile: true, fotos: 0 },
  },
  {
    slug: 'upa-facil', mundo: 'pesquisa', fase: true,
    titulo: 'UPA Fácil 24h', cliente: 'Estudo de caso · Coderhouse', ano: 2025, tipo: 'Aplicativo',
    resumo: 'Aplicativo para pacientes do SUS saberem o tempo de espera nas UPAs antes de sair de casa. Autotriagem, check-in remoto e mapa das unidades próximas.',
    impacto: 'Esperas de três a seis horas e pouca previsão. O app mostra o tempo de espera da UPA antes de a pessoa sair de casa.',
    papel: ['Pesquisa com usuários', 'UX/UI design', 'Product design', 'Testes de usabilidade'],
    stack: ['Figma'],
    fatos: [
      { v: '75%', k: 'dos entrevistados queriam a estimativa de espera antes de sair de casa' },
      { v: '150', k: 'cadastros na primeira semana da lista de espera' },
      { v: '80%', k: 'disseram que usariam o aplicativo' },
    ],
    blocos: [
      { t: 'O problema', p: 'Filas longas, triagem lenta e pouca previsibilidade. A espera relatada vai de três a seis horas.' },
      { t: 'O processo', p: 'Entrevistas, mapa de empatia e personas, jornada, Crazy 8, wireframes, protótipo de média fidelidade e testes de usabilidade.' },
    ],
    nota: 'Estudo acadêmico. Os números são os publicados no estudo de caso; o aplicativo não está implantado no SUS.',
    link: { url: 'https://www.figma.com/proto/0z9qCLUoMa9CPWAJcAaQVN/UPA-24h---App', rotulo: 'Abrir o protótipo' },
    m: { loop: false, tall: false, mobile: false, fotos: 2 },
  },
  {
    slug: 'uni-participacoes', mundo: 'pesquisa', fase: true,
    titulo: 'Uni Participações', cliente: 'Unimed Uberlândia', ano: 2025, tipo: 'Site institucional',
    resumo: 'Reposicionamento digital da Uni Participações, braço de negócios, tecnologia e investimentos do grupo Unimed Uberlândia. O site organiza uma estrutura com várias empresas em uma narrativa simples.',
    impacto: 'Um grupo com várias empresas explicado em uma só história, no ar a tempo do evento de lançamento.',
    papel: ['UX/UI design', 'Estratégia digital', 'Desenvolvimento no-code'],
    stack: ['Framer'],
    blocos: [
      { t: 'O desafio', p: 'A presença digital era limitada e a pesquisa mostrou falta de clareza sobre o papel da Uni dentro do grupo. O conteúdo precisava servir a cooperados e a parceiros externos, com prazo preso ao evento de lançamento.' },
      { t: 'A solução', p: 'Três pilares: clareza institucional, inovação como identidade e navegação fluida. A página segue uma ordem de história: quem é a Uni, suas empresas e áreas, casos e resultados, e o convite para fazer negócio.' },
      { t: 'O resultado', p: 'O site foi ao ar em fevereiro de 2025, no evento institucional da empresa, e passou a ser a base para medir engajamento e atualizar conteúdo.' },
    ],
    link: { url: 'https://uniparticipacoes.framer.website', rotulo: 'Abrir o site' },
    m: { loop: true, tall: true, mobile: true, fotos: 1 },
  },
  {
    slug: 'informativo', mundo: 'interface', fase: true,
    titulo: 'Informativo do Cooperado', linhas: ['Informativo do', 'Cooperado'], cliente: 'Unimed Uberlândia', ano: 2024, tipo: 'Plataforma web',
    resumo: 'O informativo dos médicos cooperados saiu de um PDF enviado por WhatsApp e virou uma plataforma web. Pela primeira vez foi possível medir acesso e interesse por assunto.',
    impacto: 'Um PDF enviado por WhatsApp virou uma plataforma que, pela primeira vez, mede o que os médicos leem.',
    papel: ['Web design', 'UX/UI design'],
    stack: ['Framer'],
    blocos: [
      { t: 'O desafio', p: 'O PDF era pouco prático de ler, o único sinal de engajamento era a contagem de visualizações do WhatsApp e não havia dado para orientar o que publicar.' },
      { t: 'A solução', p: 'Conversas com o time de relacionamento e com médicos definiram as necessidades. A plataforma nasceu responsiva e preparada para registrar o uso e ajustar o conteúdo ao interesse dos cooperados.' },
      { t: 'O resultado', p: 'Retorno positivo dos médicos sobre layout e conteúdo, e um informativo que deixou de ser um arquivo para virar um canal que se mede e se ajusta.' },
    ],
    link: { url: 'https://informativodocooperado.framer.website', rotulo: 'Abrir a plataforma' },
    m: { loop: true, tall: true, mobile: true, fotos: 2 },
  },

  /* ---- Fases bônus ---- */
  {
    slug: 'forno-vuze-380', titulo: 'Forno Vuze 380', cliente: 'Blips', ano: 2026, tipo: '3D de produto',
    resumo: 'Imagens de produto do forno de esteira Vuze 380 feitas em Blender Cycles. A cena nasce de scripts e medidas, passa por etapas com a mesma câmera e só avança com aprovação.',
    papel: ['Modelagem 3D', 'Materiais e luz', 'Direção de imagem'], stack: ['Blender', 'Cycles', 'Python'],
    blocos: [{ t: 'O método', p: 'Só entra na cena o que está na fonte do produto. Cada dado é marcado como vindo da fonte, estimado ou recriado, e quem modela não aprova o próprio trabalho.' }],
    m: { loop: false, tall: false, mobile: false, fotos: 3 },
  },
  {
    slug: 'dumo', titulo: 'Dumo', cliente: 'Dumo Engenharia e Arquitetura', ano: 2024, tipo: 'Site institucional',
    resumo: 'Site de um escritório de engenharia e arquitetura de alto padrão. Apresenta serviços, obras entregues e diferenciais com um desenho que equilibra sofisticação e facilidade de uso.',
    papel: ['Website', 'Design system', 'UX/UI design'], stack: ['Framer'],
    blocos: [
      { t: 'O desafio', p: 'Mostrar a sofisticação da Dumo de forma clara e fazer cada seção comunicar eficiência, personalização e qualidade.' },
      { t: 'A solução', p: 'Desenho visual refinado, navegação direta para serviços e projetos e conteúdo que expõe missão e diferenciais, com cada elemento reforçando a marca.' },
    ],
    link: { url: 'https://dumo.framer.website', rotulo: 'Abrir o site' },
    m: { loop: true, tall: true, mobile: true, fotos: 1 },
  },
  {
    slug: 'jackdsgn-motion', pessoal: true, titulo: 'Jackdsgn · Motion', cliente: 'Projeto autoral', ano: 2026, tipo: 'Site',
    resumo: 'Site de motion design e direção de arte. As peças tocam no formato original, o hover desacelera o movimento e os serviços aparecem em cartões que se abrem e podem ser arrastados.',
    papel: ['Direção de arte', 'UI design', 'Motion', 'Implementação'], stack: ['HTML', 'CSS', 'JavaScript'],
    link: { url: 'https://jackdsgn.github.io/', rotulo: 'Abrir o site' },
    m: { loop: true, tall: true, mobile: true, fotos: 0 },
  },
  {
    slug: 'ui-morph', pessoal: true, titulo: 'UI Morph Colorful', cliente: 'Desafio XPPEN', ano: 2026, tipo: 'Motion em código',
    resumo: 'Vídeo de interface feito só com código: componentes que se transformam uns nos outros, com molas e trocas de cor que partem do cursor, sincronizados com a batida da música.',
    papel: ['Motion design', 'Código'], stack: ['HTML', 'JavaScript', 'Playwright', 'ffmpeg'],
    m: { loop: true, tall: false, mobile: false, fotos: 0 },
  },
  {
    slug: 'gooday', pessoal: true, titulo: 'Gooday', cliente: 'Projeto pessoal', ano: 2023, tipo: 'Aplicativo',
    resumo: 'Rede social para quem busca uma vida saudável: alimentação, atividade física e bem-estar, com restaurantes, eventos, grupos e um feed. Mais de 60 telas desenhadas e prototipadas no Figma.',
    papel: ['Product design', 'Design system', 'UX/UI design'],
    stack: ['Figma', 'Auto layout', 'Smart Animate'],
    fatos: [{ v: '60+', k: 'telas desenhadas e prototipadas' }],
    blocos: [
      { t: 'O desafio', p: 'Organizar mais de 60 telas mantendo navegação e consistência visual, com carrosséis, menus dinâmicos, perfis e animações.' },
      { t: 'A solução', p: 'Um design system com cor, tipografia e espaçamento consistentes, componentes reutilizáveis em auto layout e protótipo interativo com Smart Animate.' },
    ],
    m: { loop: false, tall: false, mobile: false, fotos: 0 },
  },
];
