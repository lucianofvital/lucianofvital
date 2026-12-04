# Validação do portfólio

Rodada de 4 de dezembro de 2026. Os testes usaram Chromium 143 com Playwright e a verificação WCAG automatizada usou axe-core 4.10.3. O original foi reproduzido a partir de `274f7a6`, cujo HTML correspondia à página publicada observada na auditoria.

## Comparativos

Em cada imagem, a versão anterior está à esquerda e a nova versão está à direita.

### Desktop

![Antes e depois da abertura em 1440 pixels](imagens/comparativo-desktop.webp)

### Celular

![Antes e depois da abertura em 390 pixels](imagens/comparativo-mobile.webp)

[Galeria no meio da rolagem](imagens/galeria-em-rolagem.webp) · [Estudo de caso do Marginalia](imagens/estudo-de-caso.webp)

## O que foi testado

| Verificação | Resultado |
| --- | --- |
| Layout em 320, 360, 390, 430, 768, 1024, 1440 e 1920 px | Hero, fotografia e conteúdo carregados, sem overflow horizontal. |
| Galeria | Deslocamento real por rolagem no desktop, botões e progresso. Um link que recebe foco fora do quadro entra em vista. Redimensionar remove ou monta novamente a área fixada. |
| Teclado | Link para pular o cabeçalho, foco no conteúdo, FAQ com Enter, ampliação de captura com foco inicial e fechamento com Escape retornando ao botão. |
| Celular | Menu abre, fecha e leva ao destino por toque. A mudança para paisagem mantém a largura do documento. |
| Preferência por movimento reduzido | Retira o pin e o movimento contínuo. Os controles manuais do laboratório e as páginas de projetos continuam acessíveis. |
| Sem JavaScript ou falha do GSAP | Projetos, menu básico, contato e estudos continuam disponíveis. A falha do GSAP permite usar o menu aprimorado. |
| Laboratório e contato | O cartaz anima e pausa por comando. O segundo experimento retorna ao registro inicial de zero. A cópia do WhatsApp preserva o número pessoal usado na versão anterior. |
| Estrutura e links | Links internos, recursos e âncoras nas nove páginas conferidos. As 16 URLs externas distintas retornaram HTTP 200 ou redirecionaram para destino 200. |
| Console e axe | Sem erros de JavaScript nos oito tamanhos e sem violações detectadas pelo axe nas páginas e estados verificados, incluindo home desktop, home mobile e estudo do Marginalia. |

## Desempenho

| Métrica | Leitura local |
| --- | --- |
| LCP | Entre 0,30 s e 0,54 s na rodada de oito larguras. |
| CLS | De 0 a 0,0002 na abertura. |
| INP | Exige medição representativa da interação em produção e ficou pendente. |

A medição serviu os arquivos estáticos ao Chromium pelo Playwright, sem latência de hospedagem. Os números descrevem o build observado em laboratório. Safari, Firefox, leitores de tela físicos e medições em campo ficam para depois da aprovação da branch.
