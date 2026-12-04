# Portfólio de Leonardo Martins

Portfólio bilingue em Next.js App Router, pré-renderizado para GitHub Pages. O português mantém o endereço existente; o inglês tem endereço próprio. Não depende de backend, formulário externo ou WebGL.

```sh
npm ci
npm run lint
npm run build
npm test
npm start
```

A pré-visualização corre localmente em http://127.0.0.1:4173/portfolio-leonardo-martins/. A verificação do export cobre as dez páginas PT/EN, caminhos, âncoras, metadados, sitemap e orçamento de JavaScript.

- Conteúdos: `lib/portfolio.ts`. Componentes e estilos: `components/portfolio/`.
- Imagens originais em `public/images/` preservadas. O diretório `legacy/` guarda os antigos pontos de entrada, sem os publicar como páginas.
- O CV público em português fica em `public/cv/` e não contém o número de telemóvel. A página EN identifica o idioma do PDF.
- CivilConnect está apresentado como projeto de estágio, separado dos projetos próprios. Não se incluem websites institucionais como trabalhos realizados.
- A validação não publica. Na nova configuração, o workflow de publicação só corre mediante execução manual na `main` e após aprovação explícita.
