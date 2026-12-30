# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + Tailwind CSS (SSG estático) com deploy automatizado via GitHub Actions para GitHub Pages (preview com `BASE_PATH`) e Hostinger via SFTP/push na `main` (produção), seguindo o fluxo do projeto Grimmdev.

## Users

- **Público internacional (EN / RU):** estrangeiros, expatriados, nômades digitais, profissionais remotos e empreendedores que vivem, investem ou planejam se estabelecer no Sul do Brasil (e no Brasil em geral) e precisam navegar imigração, contratos, imóveis, abertura de empresa e questões familiares com segurança jurídica.
- **Público brasileiro (PT-BR):** empreendedores, proprietários, inquilinos, profissionais remotos e famílias no Sul do Brasil e no exterior que buscam atuação judicial e extrajudicial direta e clara.

## Product Purpose

Substituir a landing page única atual no Tilda (`https://mateusszczepanski.tilda.ws/`) por um site institucional e de conversão multi-página em 3 idiomas (PT-BR, EN, RU), arquitetado para:
1. Ranquear organicamente em buscas de alta intenção (SEO multilíngue com `hreflang` e páginas dedicadas por serviço);
2. Ser facilmente extraído e citado por motores generativos (GEO / LLMs: HTML 100% estático, Schema.org rico, conteúdo Answer-First e `llms.txt`);
3. Converter visitantes qualificados via Telegram, Instagram e formulário de triagem inteligente, em estrita conformidade com o Código de Ética da OAB.

## Positioning

Atuação jurídica individual, direta e trilíngue (PT-BR, EN, RU) conduzida pessoalmente por Mateus Szczepanski Santana Merlo (OAB/RS 117.903) no Sul do Brasil, unindo atuação judicial e extrajudicial para estrangeiros, profissionais remotos e empreendedores em 6 frentes conectadas: Consultoria Imigratória, Contratos e Negócios, Direito Imobiliário, Apoio ao Empreendedor, Direito de Família e Profissionais Remotos.

## Operating Context

- Visitantes internacionais pesquisam dúvidas práticas sobre vistos, residência, aluguel, compra de imóvel e abertura de empresa no Brasil via Google, ChatGPT/Perplexity e comunidades no Telegram.
- A decisão de contato depende de confiança imediata na credencial (OAB/RS 117.903), clareza sobre como o processo funciona na prática e acesso direto ao advogado sem intermediários.
- O site será publicado inicialmente em GitHub Pages (preview) e posteriormente migrado para domínio próprio na Hostinger com atualização contínua via push no GitHub.

## Capabilities and Constraints

- **Arquitetura de rotas:** Multi-página SSG em 3 idiomas nativos (`/` PT-BR, `/en/` EN, `/ru/` RU): Home, Sobre/Compromisso, 6 páginas dedicadas de serviço por idioma, FAQ, Contato e Privacidade/LGPD.
- **Canais de conversão ativos:** Telegram (`https://t.me/mateus_szczepanski`), Instagram (`https://www.instagram.com/mateus.szczepanski/`) e Formulário de Triagem Inteligente (sem WhatsApp).
- **Conformidade ética obrigatória (OAB — Provimento 205/2021):** comunicação sóbria, informativa e sem promessa de resultado, sem mercantilização ou garantias de êxito, com aviso explícito de que a triagem inicial é informativa e não gera vínculo automático antes da análise documental.
- **Decisões pendentes (centralizadas em config para fácil troca pós-compra):** domínio definitivo de produção, endpoint de envio do formulário (ex.: Formspree/Web3Forms), e-mail profissional definitivo e endereço físico (se aplicável).

## Brand Commitments

- **Titular:** Mateus Szczepanski Santana Merlo (assinatura: Mateus Szczepanski S. Merlo / Матеуш Щепаньский С. Мерло) — `OAB/RS 117.903`.
- **Ativos reais preservados do site atual:** retrato profissional do Mateus (`Profissional_Sorrind.png`) e brasão/logo existente (`logo_topo_do_pagina_.png` / `logo_mobile.png`).
- **Liberdade visual:** o protótipo HTML do Stitch é apenas uma referência inicial não vinculante; a direção visual pode ser construída do melhor modo para autoridade, SEO, GEO e conversão.
- **Voz:** ética, objetiva, confidencial, clara e acolhedora para estrangeiros enfrentando a burocracia brasileira.

## Evidence on Hand

- Site atual analisado (`https://mateusszczepanski.tilda.ws/`, `/english/`, `/ru/`): textos oficiais completos nos 3 idiomas, 6 serviços confirmados, links reais do Telegram e Instagram, OAB/RS 117.903, retrato profissional real e brasão/logo oficial.
- Perfil oficial no LinkedIn (`https://www.linkedin.com/in/mateus-szczepanski-santana-merlo-632953198/`): Bacharel em Direito pela PUCRS (2012–2017, bolsista integral), Pós-graduação Lato Sensu em Direito Civil e Processo Civil pela FMP (2024–2025), formação complementar em Processo Administrativo Aplicado aos Serviços de Registro de Imóveis e Tabelionato, base em Porto Alegre (RS) e experiência prática desde 2013 (TRF4 e contencioso cível/empresarial/imobiliário/regularização fundiária — sem expor nomes de ex-clientes corporativos por conformidade ética OAB).
- **Ausências que não devem ser fabricadas:** depoimentos de clientes, taxas de aprovação, volume de processos, prêmios ou promessas de prazo/resultado.

## Product Principles

1. **Clareza jurídica antes do jargão:** cada página responde de forma direta o que é o serviço, para quem serve, quais cenários cobre e como ocorre a triagem inicial (Answer-First para humanos e RAG/LLMs).
2. **Autoridade verificável (E-E-A-T + OAB):** identidade profissional clara, credencial OAB em destaque e transparência sobre escopo e limites éticos.
3. **Multilíngue de primeira classe:** PT-BR, EN e RU com rotas, metadados, Schema e tipografia (incluindo cirílico completo) tratados com igual rigor.
4. **Conversão sem fricção e qualificada:** caminhos imediatos para Telegram, Instagram e formulário de triagem contextualizado por área de atuação.

## Accessibility & Inclusion

- Conformidade WCAG 2.2 AA, navegação por teclado, alto contraste, foco visível, suporte nativo a caracteres latinos e cirílicos (RU) e carregamento veloz em conexões móveis.
