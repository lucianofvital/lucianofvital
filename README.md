# Luciano F. Vital · Entre a rua e o código

Portfólio de design, desenvolvimento criativo e produção cultural no Recife. A versão publicada usa GitHub Pages e o domínio [lucianofvital.com.br](https://www.lucianofvital.com.br/).

## Rodar localmente

Na raiz do repositório, execute:

```sh
python3 -m http.server 8000
```

Abra [localhost:8000](http://localhost:8000/). HTML, CSS e JavaScript são servidos diretamente e o site dispensa uma etapa de build.

## Onde editar

| Arquivo ou pasta | Conteúdo |
| --- | --- |
| `index.html` | Apresentação, especialidades, índice de projetos, experimentos, processo e contato. O link com `id="whatsapp"` alimenta o botão de cópia. |
| `projetos/` | Estudos de caso e arquivo de trabalhos, publicados como páginas HTML independentes. |
| `css/style.css` | Paleta, fontes, componentes, composições e adaptações por tamanho de tela. |
| `js/script.js` | Menu, cópia de contato, laboratório e ampliação de capturas. |
| `js/motion.js` | Timelines GSAP, paralaxe, galeria horizontal, colagem e microinterações. |
| `assets/` | Imagens WebP, fontes WOFF2, texturas, peças da Banca e dependências locais. |
| `CNAME`, `robots.txt`, `sitemap.xml` | Domínio do GitHub Pages e caminhos para indexação. |

Para incluir um trabalho, crie uma página em `projetos/`, ligue-a a partir do índice ou do arquivo e acrescente a URL canônica ao sitemap. Mantenha categoria, papel, créditos e links verificáveis junto da captura.

- [Auditoria, direção de arte e créditos](docs/auditoria.md)
- [Validação e registros visuais](docs/validacao.md)
