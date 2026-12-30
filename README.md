# Mateus Szczepanski S. Merlo — Consultoria Jurídica e Advocacia (OAB/RS 117.903)

Site institucional e de conversão multilíngue (**PT-BR · EN · RU**) construído em **Astro + Tailwind CSS (SSG estático)** com arquitetura completa de **SEO técnico, GEO (Generative Engine Optimization)** e estrita conformidade com o **Código de Ética da OAB (Provimento 205/2021)**.

## Arquitetura de Rotas (33 páginas estáticas + 404 + SEO/GEO)

- **PT-BR (raiz `/`)**: `/`, `/sobre/`, `/faq/`, `/contato/`, `/privacidade/` e 6 páginas dedicadas em `/servicos/<slug>/`
- **EN (`/en/`)**: `/en/`, `/en/about/`, `/en/faq/`, `/en/contact/`, `/en/privacy/` e 6 páginas dedicadas em `/en/services/<slug>/`
- **RU (`/ru/`)**: `/ru/`, `/ru/about/`, `/ru/faq/`, `/ru/contact/`, `/ru/privacy/` e 6 páginas dedicadas em `/ru/services/<slug>/`
- **Endpoints SEO & GEO**: `/robots.txt` (permissivo para buscadores e crawlers de IA), `/sitemap.xml` (com `xhtml:link hreflang` cruzado) e `/llms.txt`

## Desenvolvimento Local

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Deploy: GitHub Pages (agora) e Hostinger por Push (domínio próprio)

### 1. Preview no GitHub Pages
1. Suba o repositório para o GitHub na branch `main`.
2. Em **Settings → Pages**, selecione **Source: GitHub Actions**.
3. O workflow `.github/workflows/preview.yml` compila automaticamente com `BASE_PATH=/<nome-do-repo>` e publica no GitHub Pages a cada push.

### 2. Produção na Hostinger (automático via push na `main`)
Assim que comprar o domínio e configurar a hospedagem na Hostinger:
1. Em **Settings → Secrets and variables → Actions → Variables**, crie:
   - `SITE_URL`: ex. `https://seudominio.adv.br`
   - `PUBLIC_FORM_ENDPOINT` *(opcional)*: endpoint Formspree/Web3Forms se quiser receber o formulário por e-mail além do Telegram estruturado.
2. Em **Settings → Secrets and variables → Actions → Secrets**, crie:
   - `SFTP_HOST`, `SFTP_USER`, `SFTP_PASSWORD` (ou `SFTP_SSH_KEY`), `SFTP_PORT` (`65002`), `SFTP_REMOTE_PATH` (ex. `/public_html`).
3. A partir daí, cada `git push` na `main` gera o build limpo (`BASE_PATH=''`) e sincroniza `dist/` automaticamente na Hostinger via `.github/workflows/deploy.yml`.
