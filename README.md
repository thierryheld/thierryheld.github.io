# Portfólio — Thierry Held (`github.io`)

Portfólio estático de **Análise de Dados & Business Intelligence (BI)** pronto para publicação gratuita no **GitHub Pages** (`https://thierryheld.github.io`).

## Estrutura do projeto

- `index.html` — Estrutura semântica e seções do portfólio (Hero, Sobre, Competências, Projetos, Experiência, Formação/Certificações/Idiomas e Contato).
- `styles.css` — Layout responsivo com suporte a tema escuro e claro (`data-theme`).
- `app.js` — Alternância de idioma (**PT-BR / EN**), filtro de competências, renderização dos projetos e modal de detalhes.
- `favicon.svg` — Ícone vetorial para a aba do navegador.

## Como personalizar

No topo do arquivo `app.js`, o objeto `PORTFOLIO_CONFIG` já está apontando para `https://github.com/thierryheld`. Se quiser apontar cada card de projeto para um repositório específico, atualize `repoUrl` no array `PROJECTS`:

```js
const PORTFOLIO_CONFIG = {
  githubUrl: "https://github.com/thierryheld",
  linkedinUrl: "https://www.linkedin.com/in/thierryoliveiraheld/"
};
```

## Como publicar no GitHub Pages (`thierryheld.github.io`)

1. Acesse [github.com/new](https://github.com/new) e crie um repositório público chamado exatamente **`thierryheld.github.io`**.
2. Envie os arquivos deste diretório (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `README.md`) para a branch `main` do repositório:
   - Pelo próprio site do GitHub: clique em **Add file → Upload files**, arraste os arquivos e clique em **Commit changes**; **ou**
   - Via terminal com Git:
     ```bash
     git init
     git add .
     git commit -m "feat: portfolio inicial"
     git branch -M main
     git remote add origin https://github.com/thierryheld/thierryheld.github.io.git
     git push -u origin main
     ```
3. No repositório, abra **Settings → Pages**:
   - Em **Source**, selecione **Deploy from a branch**.
   - Em **Branch**, selecione **main** e a pasta **`/ (root)`**, depois clique em **Save**.
4. Em cerca de 1 a 2 minutos o site estará no ar em `https://thierryheld.github.io`.
