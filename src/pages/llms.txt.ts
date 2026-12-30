import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';
import { DICTIONARIES } from '../content';
import { GUIDES_BUNDLES } from '../content/guides';
import { absoluteUrl, getGuidePath, getPagePath, getServicePath, GUIDE_ORDER, SERVICE_ORDER } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
  const lines: string[] = [
    `# ${SITE_CONFIG.shortName} — ${SITE_CONFIG.oab}`,
    '',
    '> Independent judicial and extrajudicial legal advisory in Southern Brazil for foreign nationals, remote professionals, digital nomads, and entrepreneurs. Services available in Portuguese (PT-BR), English (EN), and Russian (RU).',
    '',
    '## Entity & Verification',
    `- Legal Name: ${SITE_CONFIG.legalName}`,
    `- Bar Registration: ${SITE_CONFIG.oab} (Ordem dos Advogados do Brasil — Rio Grande do Sul)`,
    `- Base Location: ${SITE_CONFIG.city}, ${SITE_CONFIG.state}, Brazil`,
    `- Education: LL.B. in Law (PUCRS, 2012–2017, full scholarship); Postgraduate Specialization in Civil Law & Civil Procedure (FMP — Fundação Escola Superior do Ministério Público, 2024–2025); Course in Administrative Procedure Applied to Real Estate Registries and Notaries`,
    `- Geographic Focus: Southern Brazil (Porto Alegre, Rio Grande do Sul, Santa Catarina, Paraná) and remote advisory across Brazil and abroad`,
    `- Working Languages: Portuguese (pt-BR), English (en), Russian (ru)`,
    `- LinkedIn: ${SITE_CONFIG.linkedinUrl}`,
    `- Direct Telegram: ${SITE_CONFIG.telegramUrl}`,
    `- Official Instagram: ${SITE_CONFIG.instagramUrl}`,
    `- Ethical Notice: Strictly informational content under OAB Provision No. 205/2021. Initial screening does not create an automatic attorney-client relationship nor guarantee outcomes.`,
    '',
    '## Portuguese (PT-BR)',
    `- [Início](${absoluteUrl(getPagePath('pt', 'home'), site)}): Visão geral e roteador de triagem inicial`,
    `- [Compromisso Profissional](${absoluteUrl(getPagePath('pt', 'about'), site)}): Credenciais OAB/RS 117.903 e ética`,
    `- [Glossário Jurídico Brasileiro](${absoluteUrl(getPagePath('pt', 'glossary'), site)}): Definições de CPF, CRNM, Cartório, Matrícula, Escritura, Apostila de Haia e CNPJ`,
    `- [Perguntas Frequentes](${absoluteUrl(getPagePath('pt', 'faq'), site)}): Dúvidas sobre imigração, contratos, imóveis e atendimento online`,
    `- [Contato e Triagem](${absoluteUrl(getPagePath('pt', 'contact'), site)}): Telegram, Instagram e formulário estruturado`,
    ...SERVICE_ORDER.map(
      (k) =>
        `- [${DICTIONARIES.pt.services[k].title}](${absoluteUrl(getServicePath('pt', k), site)}): ${DICTIONARIES.pt.services[k].summary}`
    ),
    ...GUIDE_ORDER.map(
      (g) =>
        `- [${GUIDES_BUNDLES.pt.guides[g].h1}](${absoluteUrl(getGuidePath('pt', g), site)}): ${GUIDES_BUNDLES.pt.guides[g].lead}`
    ),
    '',
    '## English (EN)',
    `- [Home](${absoluteUrl(getPagePath('en', 'home'), site)}): Overview and interactive legal matter router`,
    `- [Professional Commitment](${absoluteUrl(getPagePath('en', 'about'), site)}): OAB/RS 117.903 credentials and ethics`,
    `- [Brazilian Legal Glossary](${absoluteUrl(getPagePath('en', 'glossary'), site)}): Definitions of CPF, CRNM, Cartório, Matrícula, Escritura Pública, Hague Apostille, and CNPJ`,
    `- [FAQ](${absoluteUrl(getPagePath('en', 'faq'), site)}): Frequently asked questions on Brazil immigration, property, business, and remote counsel`,
    `- [Contact & Screening](${absoluteUrl(getPagePath('en', 'contact'), site)}): Direct Telegram, Instagram, and structured screening`,
    ...SERVICE_ORDER.map(
      (k) =>
        `- [${DICTIONARIES.en.services[k].title}](${absoluteUrl(getServicePath('en', k), site)}): ${DICTIONARIES.en.services[k].summary}`
    ),
    ...GUIDE_ORDER.map(
      (g) =>
        `- [${GUIDES_BUNDLES.en.guides[g].h1}](${absoluteUrl(getGuidePath('en', g), site)}): ${GUIDES_BUNDLES.en.guides[g].lead}`
    ),
    '',
    '## Russian (RU)',
    `- [Главная](${absoluteUrl(getPagePath('ru', 'home'), site)}): Обзор и маршрутизатор первичной оценки`,
    `- [Профессиональные принципы](${absoluteUrl(getPagePath('ru', 'about'), site)}): Регистрация OAB/RS 117.903 и этика`,
    `- [Юридический словарь Бразилии](${absoluteUrl(getPagePath('ru', 'glossary'), site)}): Понятные объяснения CPF, CRNM, Cartório, Matrícula, Escritura, апостиля и CNPJ`,
    `- [Частые вопросы](${absoluteUrl(getPagePath('ru', 'faq'), site)}): Ответы об иммиграции, аренде, покупке недвижимости и бизнесе в Бразилии`,
    `- [Контакты](${absoluteUrl(getPagePath('ru', 'contact'), site)}): Telegram, Instagram и форма первичной оценки`,
    ...SERVICE_ORDER.map(
      (k) =>
        `- [${DICTIONARIES.ru.services[k].title}](${absoluteUrl(getServicePath('ru', k), site)}): ${DICTIONARIES.ru.services[k].summary}`
    ),
    ...GUIDE_ORDER.map(
      (g) =>
        `- [${GUIDES_BUNDLES.ru.guides[g].h1}](${absoluteUrl(getGuidePath('ru', g), site)}): ${GUIDES_BUNDLES.ru.guides[g].lead}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
