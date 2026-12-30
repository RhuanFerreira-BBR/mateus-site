import type { GuidesBundle } from './types';

export const guidesEn: GuidesBundle = {
  locale: 'en',
  hubHeading: 'Practical Guides & Brazilian Legal Glossary',
  hubLead:
    'Focused legal briefings for foreign nationals, remote professionals, and founders to understand Brazilian documents, rules, and risks before taking action.',
  guideReadLabel: 'Read legal guide',
  glossaryNavLabel: 'Glossary',
  glossaryCardTitle: 'Brazilian Legal Glossary for Foreigners',
  glossaryCardDesc:
    'Clear definitions of CPF, CRNM, Cartório, Matrícula, Escritura Pública, Power of Attorney, Hague Apostille, União Estável, and CNPJ.',
  glossaryCardCta: 'Open full glossary',
  updatedPrefix: 'Updated',
  legalBasisLabel: 'Legal basis',
  relatedGuidesHeading: 'Related practical guides',
  relatedServicesHeading: 'Related legal services',
  guides: {
    'digital-nomad': {
      key: 'digital-nomad',
      code: 'G-01',
      shortTitle: 'Digital Nomad Visa',
      seoTitle: 'Brazil Digital Nomad Visa Guide | Mateus Szczepanski',
      metaDescription:
        'Legal guide to Brazil’s Digital Nomad Visa (VITEM XIV) and residency: remote-work proof, income rules, Hague Apostille, and filings.',
      h1: 'Brazil Digital Nomad Visa & Residency Guide',
      lead: 'Statutory eligibility, remote employment proof, apostilled civil records, and choosing between a consular visa or in-country residency.',
      legalBasis: 'Brazilian Migration Law (Law 13.445/2017) · CNIG Normative Resolution 45/2021',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'Brazil’s Digital Nomad Visa (VITEM XIV) and corresponding residence authorization allow foreign nationals working remotely for employers or clients outside Brazil to live in the country for up to 1 year, renewable. Local Brazilian employment is prohibited; applicants must document remote work, statutory monthly income or savings, valid health coverage, and properly apostilled civil records.',
      comparisonTitle: 'Consular Visa (Abroad) vs. In-Country Residence Authorization',
      tableHeaders: ['Criterion', 'Consular Visa (VITEM XIV)', 'In-Country Residency (Brazil)'],
      comparisonRows: [
        {
          col1: 'Where to apply',
          col2: 'Brazilian Consulate or Embassy abroad prior to departure',
          col3: 'MigranteWeb portal (Ministry of Justice) while legally inside Brazil',
        },
        {
          col1: 'Federal Police registration',
          col2: 'Mandatory after entering Brazil to obtain your CRNM ID card',
          col3: 'Completed after approval is published in Brazil’s Official Gazette',
        },
        {
          col1: 'Foreign documents',
          col2: 'Reviewed according to the specific consulate’s documentary rules',
          col3: 'Requires Hague Apostille from issuing country + Brazilian sworn translation',
        },
        {
          col1: 'Best fit',
          col2: 'Travelers who prefer arriving in Brazil with a visa already stamped',
          col3: 'Visitors already in Brazil lawfully who decide to stay longer',
        },
      ],
      checklistTitle: 'Core document checklist before filing',
      checklistItems: [
        {
          title: 'Proof of foreign remote work',
          detail:
            'Employment agreement, international B2B/contractor contract, or formal employer letter confirming remote work for a non-Brazilian entity.',
        },
        {
          title: 'Statutory income or savings threshold',
          detail:
            'Recent bank statements or pay slips meeting the monthly income or available balance threshold under CNIG Resolution 45/2021.',
        },
        {
          title: 'Apostilled background checks & civil records',
          detail:
            'Valid criminal record certificates from recent countries of residence plus birth certificate, apostilled and sworn-translated when filed inside Brazil.',
        },
        {
          title: 'Health insurance valid in Brazil',
          detail:
            'Active medical coverage policy explicitly valid across Brazilian territory for the intended stay.',
        },
      ],
      pitfallsTitle: 'Common filing mistakes that cause delays or rejections',
      pitfalls: [
        'Flying to Brazil before obtaining Hague Apostilles on birth certificates and background checks in the issuing country.',
        'Submitting foreign contracts without Brazilian sworn translations or without clearly stating remote work is exclusively for overseas clients.',
        'Letting tourist stay limits expire before filing or missing mandatory Federal Police CRNM registration deadlines.',
      ],
      relatedServices: ['immigration', 'remote'],
      faqTitle: 'Brazil Digital Nomad Visa FAQ',
      faqs: [
        {
          question: 'Can I work for Brazilian clients on a Digital Nomad Visa?',
          answer:
            'No. The Digital Nomad classification is strictly reserved for remote professional activity performed for employers or clients located outside Brazil without local employment ties.',
        },
        {
          question: 'How long is Brazil’s Digital Nomad residency valid?',
          answer:
            'Initial authorization is typically granted for up to 1 year and may be renewed for an equal period upon proving continued compliance with statutory criteria.',
        },
        {
          question: 'Can my spouse or partner join me in Brazil?',
          answer:
            'Yes. Legal dependents may apply for linked family-reunion authorization once marriage or stable-union documentation is properly formalized and apostilled.',
        },
      ],
      telegramPrefill:
        'Hello Mateus! I read your Brazil Digital Nomad Visa guide and would like to request an initial screening.',
      oabNote:
        'Informational guide based on current Brazilian migration law. Individual eligibility depends on document verification, and final decisions rest solely with Brazilian authorities.',
    },
    'family-reunion': {
      key: 'family-reunion',
      code: 'G-02',
      shortTitle: 'Family Reunion & Stable Union',
      seoTitle: 'Family Reunion Residency Brazil | Mateus Szczepanski',
      metaDescription:
        'How Brazil family reunion residency works via stable union (união estável), marriage, or Brazilian child: notary deeds and property regimes.',
      h1: 'Family Reunion & Stable Union Residency in Brazil',
      lead: 'Evidentiary requirements, notarial stable-union deeds, intentional marital property regimes, and document strategy for binational couples.',
      legalBasis: 'Law 13.445/2017 · Interministerial Ordinance MJSP/MRE 12/2018 · Brazilian Civil Code',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'Family reunion residency allows foreign nationals who are married to, in a proven stable union (união estável) with, or parents of a Brazilian citizen or resident to live lawfully in Brazil. For unmarried couples, executing a public stable-union deed at a Brazilian notary — with an explicit marital property regime choice and corroborating proof of cohabitation — protects both immigration and asset rights.',
      comparisonTitle: 'Primary family reunion pathways in Brazil',
      tableHeaders: ['Legal Basis', 'Core Document', 'Key Legal & Asset Consideration'],
      comparisonRows: [
        {
          col1: 'Stable union (união estável) with Brazilian or resident',
          col2: 'Public notarial deed at a Brazilian Cartório + proof of ongoing cohabitation',
          col3: 'Explicitly choosing a property regime avoids default partial community of assets',
        },
        {
          col1: 'Civil marriage (in Brazil or abroad)',
          col2: 'Brazilian marriage certificate or apostilled/translated foreign certificate',
          col3: 'Verify consular transcription and prenuptial regime validity under Brazilian law',
        },
        {
          col1: 'Brazilian child (parent of a child born in Brazil)',
          col2: 'Child’s Brazilian birth certificate + parent identification records',
          col3: 'Also involves custody clarity, international travel consents, and civil registration',
        },
      ],
      checklistTitle: 'What to prepare before visiting the Cartório or Federal Police',
      checklistItems: [
        {
          title: 'Apostilled civil status & identity records',
          detail:
            'Valid passport, birth certificate (and divorce decree if applicable) carrying Hague Apostille and Brazilian sworn translation.',
        },
        {
          title: 'Deliberate property regime selection',
          detail:
            'Legal review comparing total separation of assets vs. partial community property — vital when either partner holds overseas assets or companies.',
        },
        {
          title: 'Corroborating proof of shared life (for stable union)',
          detail:
            'Shared residential leases, joint accounts, health plan beneficiary records, or official declarations evidencing durable partnership.',
        },
        {
          title: 'Valid background checks & statutory declarations',
          detail:
            'Up-to-date criminal clearance records and declarations required by Brazilian migration rules.',
        },
      ],
      pitfallsTitle: 'Frequent mistakes made by international couples',
      pitfalls: [
        'Signing a boilerplate Cartório stable-union deed without reviewing its property-regime impact on personal or corporate assets.',
        'Submitting foreign records with name transliteration mismatches (very common between Cyrillic, Latin, and Brazilian translations).',
        'Assuming a newly signed notarial deed alone replaces all supporting cohabitation evidence required by migration authorities.',
      ],
      relatedServices: ['immigration', 'family'],
      faqTitle: 'Family Reunion & Stable Union FAQ',
      faqs: [
        {
          question: 'Does family reunion residency grant the right to work in Brazil?',
          answer:
            'Yes. Once residence authorization is granted and registered (CRNM), the holder is legally entitled to work in Brazil under the same general terms as residents, subject to regulated-profession rules.',
        },
        {
          question: 'Do spelling differences between my passport and birth certificate cause issues?',
          answer:
            'Yes — transliteration inconsistencies frequently trigger formal requirements at Brazilian notaries and the Federal Police. Auditing and aligning sworn translations upfront prevents delays.',
        },
        {
          question: 'Can a foreign partner join another foreign national who already holds Brazilian residency?',
          answer:
            'Yes. Family reunion applies both to family ties with Brazilian citizens and to dependents of foreign nationals holding valid residence authorization in Brazil.',
        },
      ],
      telegramPrefill:
        'Hello Mateus! I read your Family Reunion & Stable Union guide and would like to request an initial screening.',
      oabNote:
        'Informational briefing. Specific evidentiary demands depend on the couple’s civil status and the competent Brazilian authority, with no guarantee of outcome.',
    },
    'foreign-property': {
      key: 'foreign-property',
      code: 'G-03',
      shortTitle: 'Property for Foreigners',
      seoTitle: 'Buying or Renting Property in Brazil | Foreigners Guide',
      metaDescription:
        'Rules for foreigners buying or renting real estate in Brazil: CPF, matrícula title due diligence, rental deposits, and public deeds.',
      h1: 'Buying or Renting Property in Brazil as a Foreigner',
      lead: 'What Brazilian law allows, mandatory records (CPF and title checks), rental guarantee limits, and independent due diligence before paying a deposit.',
      legalBasis: 'Brazilian Tenancy Law (Law 8.245/1991) · Civil Code · Law 5.709/1971 (rural land)',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'Foreign nationals — even without permanent residency — may legally rent or purchase urban real estate in Brazil once they obtain a CPF tax number and properly formalized civil records. Before paying any purchase deposit, independent due diligence on the property’s matrícula and seller court/tax clearances is essential; for rentals, Brazil’s Tenancy Law strictly prohibits demanding more than one guarantee.',
      comparisonTitle: 'Renting vs. Buying Urban Property in Brazil as a Foreigner',
      tableHeaders: ['Factor', 'Residential / Commercial Lease', 'Urban Real Estate Purchase'],
      comparisonRows: [
        {
          col1: 'Baseline documents',
          col2: 'Passport/CRNM, CPF, and income proof or statutory rental guarantee',
          col3: 'Active CPF, passport, apostilled/translated civil status record, and POA if remote',
        },
        {
          col1: 'Primary legal risk',
          col2: 'Illegal stacking of guarantees, deposit withholding, or inflated break penalties',
          col3: 'Undisclosed seller debts, court liens, defective title, or unpaid condominium arrears',
        },
        {
          col1: 'Formalization',
          col2: 'Written lease + photo-backed entry inspection report (vistoria)',
          col3: 'Promise to purchase + Public Deed (Escritura) + Land Registry filing (Matrícula)',
        },
        {
          col1: 'Statutory limitations',
          col2: 'Governed by Law 8.245/1991 (standard 30-month term or short-term up to 90 days)',
          col3: 'Rural land and border-zone areas face specific statutory restrictions for foreigners',
        },
      ],
      checklistTitle: 'Legal safety checklist before signing or wiring funds',
      checklistItems: [
        {
          title: 'Updated property title record (Matrícula < 30 days old)',
          detail:
            'Verifies the legal owner of record and exposes mortgages, judicial attachments, easements, or encumbrances.',
        },
        {
          title: 'Seller litigation, tax, and condominium clearances',
          detail:
            'Independent checks for civil, labor, and federal/state tax claims plus written condominium and municipal IPTU clearance.',
        },
        {
          title: 'Single-guarantee compliance on rental leases',
          detail:
            'Brazilian Tenancy Law permits only ONE guarantee per lease (e.g., cash deposit up to 3 months’ rent, surety insurance, or guarantor). Combining two is unlawful.',
        },
        {
          title: 'Realistic FX & international transfer timelines',
          detail:
            'Purchase agreements funded from abroad should explicitly protect the buyer with realistic currency-exchange settlement windows.',
        },
      ],
      pitfallsTitle: 'Costly mistakes foreign buyers and tenants make in Brazil',
      pitfalls: [
        'Wiring a purchase deposit (sinal) before completing independent due diligence on both the property matrícula and the seller.',
        'Assuming a private contract or unregistered public deed transfers ownership — under Brazilian law, title passes only upon registration at the Land Registry.',
        'Signing a lease without a thorough entry inspection report or accepting a flat full-term break penalty instead of a proportional clause.',
      ],
      relatedServices: ['real-estate', 'contracts'],
      faqTitle: 'Foreign Property Ownership & Rentals FAQ',
      faqs: [
        {
          question: 'Does buying property in Brazil automatically grant residency?',
          answer:
            'Not automatically, though Brazil offers a dedicated Real Estate Investment Residency pathway requiring statutory minimum urban investment thresholds, formal foreign capital inflow, and specific documentary steps.',
        },
        {
          question: 'Can I buy a property in Brazil while living abroad?',
          answer:
            'Yes, through a specific public power of attorney executed at a Brazilian consulate or notarized with a Hague Apostille and sworn translation, paired with CPF registration and prior due diligence.',
        },
        {
          question: 'What is the maximum legal cash security deposit (caução) on a lease?',
          answer:
            'Under Law 8.245/1991, a cash rental deposit may not exceed 3 months of rent and must be held in an authorized savings account, returned with accrued interest upon clean handover.',
        },
      ],
      telegramPrefill:
        'Hello Mateus! I read your Buying or Renting Property in Brazil guide and would like to request an initial screening.',
      oabNote:
        'General informational overview. Every property and municipal registry presents specific risks requiring independent documentary review.',
    },
    'foreign-company': {
      key: 'foreign-company',
      code: 'G-04',
      shortTitle: 'Company for Foreigners',
      seoTitle: 'Opening a Company in Brazil as a Foreigner | Guide',
      metaDescription:
        'How foreigners open or own a company in Brazil: CPF, Brazilian resident attorney-in-fact, SLU/LTDA structure, and corporate governance.',
      h1: 'How Foreigners Can Open a Company in Brazil',
      lead: 'Corporate rules for resident and non-resident foreign founders, the role of the Brazilian resident representative, Articles of Association, and partner protection.',
      legalBasis: 'Brazilian Civil Code · DREI Normative Instruction 81/2020 · Federal Revenue Rules',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'Foreign nationals — whether living in Brazil or residing abroad — can open a Brazilian company (including a single-member SLU or multi-partner LTDA) or hold corporate quotas. Non-resident shareholders must hold a CPF and appoint a Brazilian-resident attorney-in-fact authorized to receive legal service; bespoke Articles of Association and a Shareholders’ Agreement protect control, IP, and exit rights.',
      comparisonTitle: 'Resident vs. Non-Resident Foreign Shareholder in Brazil',
      tableHeaders: ['Requirement', 'Resident Foreigner (CRNM)', 'Non-Resident Foreigner (Abroad)'],
      comparisonRows: [
        {
          col1: 'Can own 100% of a company (SLU)?',
          col2: 'Yes, outside specific statutorily restricted sectors',
          col3: 'Yes, with a public power of attorney appointing a resident representative in Brazil',
        },
        {
          col1: 'Can serve as company manager?',
          col2: 'Yes, directly under the Articles of Association',
          col3: 'Subject to statutory representation and power-of-attorney compliance rules',
        },
        {
          col1: 'Core founder records',
          col2: 'CPF, valid CRNM, and Brazilian proof of address',
          col3: 'CPF, passport, and apostilled/sworn-translated public power of attorney',
        },
        {
          col1: 'Operational coordination',
          col2: 'Attorney (governance/contracts) + Accountant (tax/CNPJ)',
          col3: 'Attorney + Accountant + FX bank registration for formal capital inflows',
        },
      ],
      checklistTitle: 'Legal steps before filing for a Brazilian CNPJ',
      checklistItems: [
        {
          title: 'Active CPF for every foreign individual shareholder',
          detail:
            'Mandatory for Commercial Registry (Junta Comercial) and Federal Revenue filings.',
        },
        {
          title: 'Compliant corporate power of attorney (non-residents)',
          detail:
            'Must expressly grant statutory authority to receive legal process and act before Brazilian corporate authorities, with clear boundaries.',
        },
        {
          title: 'Bespoke Articles of Association + Shareholders’ Agreement',
          detail:
            'Define signature limits, profit distributions, IP ownership, vesting, buyout formulas, and deadlock remedies before revenue starts.',
        },
        {
          title: 'Coordinated legal & accounting setup',
          detail:
            'Activity codes (CNAEs) and tax regime selected alongside a licensed Brazilian accountant to align legal and tax compliance.',
        },
      ],
      pitfallsTitle: 'Frequent corporate mistakes made by foreign founders',
      pitfalls: [
        'Relying on a generic accounting incorporation template with zero deadlock, buyout, or IP assignment protections.',
        'Granting an unlimited power of attorney to a local representative without clear fiduciary limits or revocation procedures.',
        'Wiring startup capital into Brazil without coordinating proper Central Bank / FX investment registration.',
      ],
      relatedServices: ['entrepreneur', 'contracts'],
      faqTitle: 'Opening a Company in Brazil FAQ',
      faqs: [
        {
          question: 'Do I need a Brazilian partner to open a company in Brazil?',
          answer:
            'In the vast majority of business sectors, no. Brazil’s Single-Member LLC (SLU) allows one foreign shareholder to hold 100% of the company, except in specific statutorily restricted industries.',
        },
        {
          question: 'Does opening a Brazilian company automatically grant a residence visa?',
          answer:
            'No. Incorporating a CNPJ alone does not confer residency. Investor residency is a separate immigration track requiring statutory minimum foreign capital investment and a structured business plan.',
        },
        {
          question: 'How do a lawyer and an accountant divide responsibilities?',
          answer:
            'The accountant manages tax registration, bookkeeping, and monthly tax filings; the attorney structures shareholder rights, bespoke Articles of Association, Shareholders’ Agreements, powers of attorney, and client contracts.',
        },
      ],
      telegramPrefill:
        'Hello Mateus! I read your Opening a Company in Brazil guide and would like to request an initial screening.',
      oabNote:
        'Informational corporate legal guidance. Tax calculations and bookkeeping are coordinated alongside a licensed Brazilian accountant.',
    },
  },
  glossary: {
    seoTitle: 'Brazilian Legal Glossary | Mateus Szczepanski',
    metaDescription:
      'Essential Brazilian legal glossary for foreigners: CPF, CRNM, Cartório, Matrícula, Escritura Pública, Hague Apostille, União Estável, CNPJ.',
    h1: 'Brazilian Legal Glossary for Foreigners',
    lead: 'Plain-English explanations of the Brazilian notarial, migration, property, and corporate terms foreigners encounter most often.',
    answerFirst:
      'This glossary defines the 12 core legal and administrative terms foreign nationals encounter in Brazil — CPF, CRNM, Hague Apostille, Sworn Translation, Cartório, Matrícula, Escritura Pública, Public Power of Attorney, União Estável, Tenancy Law & Caução, CNPJ & Contrato Social, and OAB — helping expats, remote workers, and founders navigate local procedures with clarity.',
    categoriesLabel: 'Browse terms',
    practicalLabel: 'In practice',
    relatedLinkLabel: 'View related legal track',
    terms: [
      {
        id: 'cpf',
        termCode: 'CPF',
        term: 'CPF — Individual Taxpayer Registry',
        localLabel: 'Cadastro de Pessoas Físicas',
        category: 'Identification',
        definition:
          'An 11-digit personal tax ID issued by Brazil’s Federal Revenue Service. Required of both Brazilians and foreigners (resident or non-resident) to rent or buy real estate, own a company, sign formal contracts, or open local accounts.',
        practicalNote:
          'Holding a CPF does not automatically make you a Brazilian tax resident, yet it is a prerequisite for nearly every civil or financial transaction.',
        relatedService: 'immigration',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'crnm',
        termCode: 'CRNM',
        term: 'CRNM — National Migration Registry Card',
        localLabel: 'Carteira de Registro Nacional Migratório',
        category: 'Immigration',
        definition:
          'The official Brazilian resident ID card (formerly known as RNE) issued by the Federal Police after registering an approved temporary visa or residence authorization.',
        practicalNote:
          'Pay strict attention to statutory registration windows after entering Brazil with a visa or receiving residence approval.',
        relatedService: 'immigration',
        relatedGuide: 'digital-nomad',
      },
      {
        id: 'apostila-haia',
        termCode: 'HAIA',
        term: 'Hague Apostille (Apostila de Haia)',
        localLabel: 'Hague Convention',
        category: 'Documents',
        definition:
          'An official international certification issued in the country of origin authenticating the signature and seal of a public document so it is legally recognized in Brazil.',
        practicalNote:
          'Must be obtained in the issuing country before Brazilian sworn translation. Countries outside the Hague Convention require consular legalization.',
        relatedService: 'immigration',
        relatedGuide: 'digital-nomad',
      },
      {
        id: 'traducao-juramentada',
        termCode: 'TRAD',
        term: 'Sworn Translation (Tradução Juramentada)',
        localLabel: 'Certified Brazilian Translator',
        category: 'Documents',
        definition:
          'An official translation carrying public faith performed by a state-licensed Brazilian Sworn Translator (Tradutor Público), mandatory for foreign documents submitted to registries, authorities, or courts in Brazil.',
        practicalNote:
          'Informal translations or translations certified abroad are normally rejected by Brazilian notaries and the Federal Police.',
        relatedService: 'immigration',
        relatedGuide: 'family-reunion',
      },
      {
        id: 'cartorio',
        termCode: 'CART',
        term: 'Cartório (Notary & Public Registry)',
        localLabel: 'Serviço Extrajudicial',
        category: 'Extrajudicial',
        definition:
          'A publicly delegated Brazilian notarial or registry office responsible for executing public deeds, powers of attorney, signature authentications, civil vital records, and real estate title registrations.',
        practicalNote:
          'Brazil separates offices by function: Tabelionato de Notas (deeds/POAs), Civil Registry, and Real Estate Registry.',
        relatedService: 'family',
      },
      {
        id: 'matricula',
        termCode: 'MATR',
        term: 'Matrícula (Real Estate Title Record)',
        localLabel: 'Registro de Imóveis',
        category: 'Real Estate',
        definition:
          'The official property ledger maintained by the Real Estate Registry showing ownership history, exact measurements, mortgages, liens, judicial freezes, and title transfers.',
        practicalNote:
          'Never pay a purchase deposit before an attorney audits an updated matrícula certificate issued within the last 30 days.',
        relatedService: 'real-estate',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'escritura-publica',
        termCode: 'ESCR',
        term: 'Escritura Pública (Public Notarial Deed)',
        localLabel: 'Tabelionato de Notas',
        category: 'Real Estate & Family',
        definition:
          'A formal public deed drafted by a Brazilian notary to formalize solemn legal acts — such as urban property purchases, stable unions, prenuptial agreements, consensual divorces, or extrajudicial probate.',
        practicalNote:
          'In property purchases, the deed must still be filed at the Real Estate Registry (matrícula) to legally transfer title.',
        relatedService: 'real-estate',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'procuracao-publica',
        termCode: 'PROC',
        term: 'Procuração Pública (Public Power of Attorney)',
        localLabel: 'Legal Representation',
        category: 'Extrajudicial',
        definition:
          'A notarized or consular power of attorney authorizing a trusted representative in Brazil to execute defined legal acts — such as closing a property purchase or representing a non-resident company shareholder.',
        practicalNote:
          'Always restrict powers to the exact transaction and set a clear validity period.',
        relatedService: 'entrepreneur',
        relatedGuide: 'foreign-company',
      },
      {
        id: 'uniao-estavel',
        termCode: 'UNES',
        term: 'União Estável (Stable Union)',
        localLabel: 'Family Law',
        category: 'Family',
        definition:
          'A legally recognized family union formed by public, continuous, and durable cohabitation with the intent to build a family, commonly formalized via public notarial deed with a chosen property regime.',
        practicalNote:
          'Frequently used by binational couples — explicitly selecting the property regime inside the deed is critical.',
        relatedService: 'family',
        relatedGuide: 'family-reunion',
      },
      {
        id: 'caucao-inquilinato',
        termCode: 'LOC',
        term: 'Tenancy Law & Caução (Security Deposit)',
        localLabel: 'Lei do Inquilinato (Law 8.245/91)',
        category: 'Real Estate',
        definition:
          'Brazil’s federal urban rental statute. Permits only one guarantee per lease (e.g., cash deposit up to 3 months’ rent, guarantor, or surety insurance) and mandates proportional early-termination penalties.',
        practicalNote:
          'Demanding both a cash deposit and a guarantor — or a deposit exceeding 3 months’ rent — violates Brazilian law.',
        relatedService: 'real-estate',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'cnpj-contrato-social',
        termCode: 'CNPJ',
        term: 'CNPJ & Contrato Social',
        localLabel: 'Corporate Law',
        category: 'Business',
        definition:
          'CNPJ is a Brazilian company’s federal tax ID; Contrato Social is the publicly registered Articles of Association setting forth shareholders, quotas, capital, activities, and management rules.',
        practicalNote:
          'Multi-partner companies should supplement the public Contrato Social with a private Shareholders’ Agreement.',
        relatedService: 'entrepreneur',
        relatedGuide: 'foreign-company',
      },
      {
        id: 'oab-sigilo',
        termCode: 'OAB',
        term: 'OAB & Attorney Confidentiality',
        localLabel: 'Brazilian Bar Association',
        category: 'Legal Ethics',
        definition:
          'The Ordem dos Advogados do Brasil (OAB) licenses and regulates attorneys in Brazil. Every active lawyer carries a verifiable registration (e.g., OAB/RS 117.903), statutory confidentiality duties, and strict ethical bans on promising outcomes.',
        practicalNote:
          'Always verify an attorney’s OAB registration before engaging counsel — informal visa agents cannot provide regulated legal representation.',
        relatedService: 'contracts',
      },
    ],
  },
};
