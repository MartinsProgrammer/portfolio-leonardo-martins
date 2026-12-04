# Portfólio de Leonardo Martins

Portfólio bilingue em Next.js App Router, pré-renderizado para GitHub Pages. O português mantém o endereço existente; o inglês tem endereço próprio. Não depende de backend, formulário externo ou WebGL.

```sh
npm ci
npm run lint
npm run build
npm test
npm start
```

A pré-visualização corre localmente em http://127.0.0.1:4173/portfolio-leonardo-martins/. A verificação do export cobre as oito páginas PT/EN, caminhos, âncoras, metadados, sitemap e orçamento de JavaScript.

- Conteúdos: `lib/portfolio.ts`. Componentes e estilos: `components/portfolio/`.
- Imagens originais em `public/images/` preservadas. O diretório `legacy/` guarda os antigos pontos de entrada, sem os publicar como páginas.
- O CV só aparece depois de ser adicionada uma edição pública aprovada em `public` e configurada em `publicCv` por idioma. Não incluir PDFs com dados de contacto não autorizados.
- Confirmar o estado e ligações dos projetos, inventário de sites institucionais e enquadramento de CivilConnect antes da revisão final. Sem métricas ou resultados inventados.
- A validação não publica. Na nova configuração, o workflow de publicação só corre mediante execução manual na `main` e após aprovação explícita.
