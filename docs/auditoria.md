# Auditoria e direção de arte

## Ponto de partida

A auditoria usou o código do [portfólio em produção](https://www.lucianofvital.com.br/), commit `274f7a6`, e leu a estrutura da [Banca Criativa](https://github.com/lucianofvital/bancacriativa), commit `8ec8b9b`. Os dois sites foram abertos no navegador. O código do portfólio publicado correspondia ao HTML do commit-base.

| Área | Observação | Mudança aplicada |
| --- | --- | --- |
| Abertura | O overlay dependia da timeline para liberar o conteúdo e usava uma barra de carregamento decorativa. | Abertura curta no próprio hero, com retrato, título e chamadas disponíveis no HTML. |
| Navegação | Havia dois elementos com o ID `vf-floating-buttons`, navegação móvel duplicada e um LinkedIn com `href="#"`. | Navegação única, link para pular o cabeçalho, menu acessível no celular e redes com destino confirmado. |
| Projetos | A lista era criada por JavaScript e o iframe era o principal meio de visualizar um trabalho. | Galeria e índice em HTML, oito páginas próprias, capturas reais, diálogo nativo de ampliação e links externos. |
| FAQ e movimento | O FAQ dependia de cliques em contêineres e as animações ocultavam partes da página antes da inicialização. | FAQ em `details`, movimento condicionado a preferências e conteúdo visível na base estática. |
| Front-end | Tailwind CDN, Ionicons, efeitos globais e PNGs de alta resolução entravam no caminho de carregamento. | CSS convencional, Barlow Condensed e Inter locais em WOFF2, imagens WebP e dois módulos JavaScript. |
| SEO | A foto de toque e a imagem em Person apontavam para caminhos inconsistentes. As imagens de compartilhamento usavam o endereço alternativo. | Canônicas no HTTPS do domínio próprio, URLs absolutas de compartilhamento, imagem Open Graph, Person, favicon, robots e sitemap. |
| Banca | O portal combina carvão, papel e laranja com colagem, tipografia condensada e navegação para quatro áreas. | O portfólio traz essa materialidade e muda a hierarquia para retrato, trabalhos, laboratório e contato pessoal. O símbolo B aparece ao apresentar o estúdio. |

O catálogo anterior tinha Sobonire Store, Teleprag, Coletivo Afrologia e Dra. Gabriela Araújo. Os quatro ganharam páginas de arquivo ou estudo de caso. Banca Criativa, Marginalia, Site Vitrine e Reel de Oferta ampliam a seleção com materiais autorais disponíveis. O Site Vitrine identifica Mesa da Rua como demonstração fictícia.

## Referências e aplicação

| Referência | O que entrou no portfólio |
| --- | --- |
| [Obys · Typography Principles no Behance](https://www.behance.net/gallery/110078429/Typography-Principles-Website) e [CSS Design Awards](https://www.cssdesignawards.com/sites/typography-principles/38301) | Manchete tipográfica com escala de cartaz, contorno e sobreposição. |
| [Unseen Studio no Awwwards](https://www.awwwards.com/sites/unseen-studio) e [Locomotive](https://locomotive.ca/en) | Galeria com ritmo próprio, imagens de trabalho em destaque e índice direto para as páginas. |
| [Studio Freight](https://studiofreight.com/work/studio-freight) | Continuidade editorial entre a estreia da identidade e as páginas que desenvolvem cada projeto. |
| [The Pop Manifesto no Godly](https://godly.website/website/the-pop-manifesto-520) | Disposição horizontal e sequência de áreas cromáticas para diferenciar trabalhos. |
| [Active Theory v5 na Communication Arts](https://www.commarts.com/webpicks/active-theory-1) | Experimentos em que o visitante decide quando interagir. A galeria pública [The FWA](https://thefwa.com/) também foi consultada. |
| [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) e [exemplo de galeria no CodePen](https://codepen.io/keaton-lockwood/pen/ExdpWBG) | Distância calculada pelo conteúdo, atualização ao redimensionar e adaptação por preferência de movimento. |

## Sistema visual e movimento

Carvão `#171717`, papel quente `#F5EFE3` e laranja-pimenta `#F34B26` alternam entre capítulos. Barlow Condensed concentra a voz de cartaz. Inter cuida da leitura e a fonte monoespaçada do sistema sinaliza contexto, sequência e controles. O tom `#A62D15` é usado em textos sobre papel quente para garantir contraste.

Na abertura, papel, retícula, fotografia, régua e manchete se deslocam em planos. A rolagem monta a colagem de apresentação e troca as amostras da seção de especialidades em telas largas. A galeria troca o eixo do movimento dentro da sua seção em telas a partir de 1000 × 640, usa a largura efetiva das peças e ajusta o quadro ao foco de teclado. Em telas menores ou com movimento reduzido, os projetos seguem em grade ou coluna e o índice mantém acesso direto aos casos.

Os dois experimentos mostram recorte tipográfico e registro de impressão. Ambos aceitam ajuste por toque e teclado. A animação contínua começa sob comando e pode ser pausada. A preferência por movimento reduzido mantém o controle manual.

## Créditos e origem

| Material | Origem |
| --- | --- |
| Retrato | `img/foto00.png`, arquivo do portfólio de Luciano F. Vital. O recorte transparente, as duas resoluções e o tratamento de cor derivam da fotografia existente. |
| Projetos de arquivo | Capturas de Sobonire Store, Teleprag, Gabriela Araújo e Afrologia no repositório original do portfólio. |
| Banca, Marginalia, Site Vitrine e Reel de Oferta | Capturas, peça de Reel e símbolo B do [acervo da Banca Criativa](https://github.com/lucianofvital/bancacriativa/tree/main/assets). O exemplo Mesa da Rua usa a fotografia de produto de Engin Akyurt (Pexels) que a Banca [credita na demonstração](https://lucianofvital.github.io/bancacriativa/demonstracoes.html#alimentacao). |
| Textura e imagem de compartilhamento | Grão produzido para o portfólio e composição nova a partir do retrato do acervo. |
| Fontes | Barlow Condensed e Inter, com as respectivas licenças SIL Open Font License em `assets/fonts/`. |
| Movimento | GSAP e ScrollTrigger 3.15.1 com aviso de licença preservado no código distribuído. [Licença padrão do GSAP](https://gsap.com/standard-license/). |

A autoria individual das fotografias presentes nos arquivos antigos não vem identificada na origem. Os estudos descrevem o que se pode verificar no material disponível e evitam números de resultado, depoimentos e atribuições de clientes sem comprovação.
