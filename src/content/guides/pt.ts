import type { GuidesBundle } from './types';

export const guidesPt: GuidesBundle = {
  locale: 'pt',
  hubHeading: 'Guias Práticos & Glossário Jurídico',
  hubLead:
    'Conteúdos técnicos diretos para estrangeiros, profissionais remotos e empreendedores entenderem documentos, prazos e riscos no Brasil antes de agir.',
  guideReadLabel: 'Ler guia técnico',
  glossaryNavLabel: 'Glossário',
  glossaryCardTitle: 'Glossário Jurídico Brasileiro para Estrangeiros',
  glossaryCardDesc:
    'Definições diretas de CPF, CRNM, Cartório, Matrícula, Escritura Pública, Procuração, Apostila de Haia, União Estável e CNPJ.',
  glossaryCardCta: 'Abrir glossário completo',
  updatedPrefix: 'Atualizado em',
  legalBasisLabel: 'Base normativa',
  relatedGuidesHeading: 'Guias práticos relacionados',
  relatedServicesHeading: 'Frentes jurídicas relacionadas',
  guides: {
    'digital-nomad': {
      key: 'digital-nomad',
      code: 'G-01',
      shortTitle: 'Visto Nômade Digital',
      seoTitle: 'Visto Nômade Digital no Brasil | Mateus Szczepanski',
      metaDescription:
        'Guia jurídico sobre visto e residência para nômade digital no Brasil: requisitos, renda, apostila de Haia e protocolo (OAB/RS 117.903).',
      h1: 'Visto e Residência para Nômade Digital no Brasil',
      lead: 'Requisitos legais, comprovação de vínculo remoto, documentos estrangeiros e diferença entre pedido no consulado ou já no Brasil.',
      legalBasis: 'Lei nº 13.445/2017 · Resolução Normativa CNIG nº 45/2021',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'O visto temporário (VITEM XIV) e a autorização de residência para nômade digital permitem que estrangeiros que trabalham remotamente para empregadores ou clientes sediados fora do Brasil permaneçam legalmente no país, inicialmente por até 1 ano, renovável. É vedado vínculo empregatício com empresa brasileira, e exige-se comprovação de trabalho remoto, renda mínima ou disponibilidade financeira e documentação civil regularizada.',
      comparisonTitle: 'Visto Consular (no exterior) vs. Autorização de Residência (no Brasil)',
      tableHeaders: ['Critério', 'Visto Consular (VITEM XIV)', 'Residência em Território Brasileiro'],
      comparisonRows: [
        {
          col1: 'Onde solicitar',
          col2: 'Consulado ou Embaixada do Brasil no exterior antes da viagem',
          col3: 'Portal MigranteWeb (Ministério da Justiça) já estando no Brasil',
        },
        {
          col1: 'Registro na Polícia Federal',
          col2: 'Obrigatório após a entrada no Brasil (prazo legal de registro para CRNM)',
          col3: 'Realizado após publicação do deferimento no Diário Oficial da União',
        },
        {
          col1: 'Documentos estrangeiros',
          col2: 'Conferidos conforme exigências do posto consular específico',
          col3: 'Certidões e antecedentes com Apostila de Haia e tradução juramentada no Brasil',
        },
        {
          col1: 'Quando faz mais sentido',
          col2: 'Para quem deseja embarcar já com visto estampado no passaporte',
          col3: 'Para quem entrou legalmente como visitante e decidiu estender a permanência',
        },
      ],
      checklistTitle: 'Checklist documental essencial antes do protocolo',
      checklistItems: [
        {
          title: 'Comprovação de trabalho remoto para o exterior',
          detail:
            'Contrato de trabalho, contrato de prestação de serviços (B2B/contractor) ou declaração formal evidenciando atividade exercida à distância para fonte pagadora estrangeira.',
        },
        {
          title: 'Capacidade financeira exigida pela norma vigente',
          detail:
            'Extratos bancários ou comprovantes de renda mensal compatíveis com o piso regulamentar (ou saldo disponível mínimo em conta, conforme a RN CNIG nº 45/2021).',
        },
        {
          title: 'Antecedentes criminais e certidões apostiladas',
          detail:
            'Certidões de antecedentes dos países de residência recente dentro do prazo de validade, com Apostila de Haia e tradução juramentada no Brasil quando protocolado no país.',
        },
        {
          title: 'Seguro saúde válido em território nacional',
          detail:
            'Apólice com cobertura médica válida no Brasil durante o período de estada previsto.',
        },
      ],
      pitfallsTitle: 'Erros comuns que geram exigências ou atrasos',
      pitfalls: [
        'Viajar ao Brasil sem emitir a Apostila de Haia na certidão de nascimento e nos antecedentes criminais ainda no país de origem.',
        'Apresentar contratos em idioma estrangeiro sem tradução juramentada ou sem deixar claro que a atividade é 100% remota para fora do Brasil.',
        'Deixar vencer o prazo de estada de turista antes de protocolar o pedido ou confundir regras de renovação anual e registro da CRNM.',
      ],
      relatedServices: ['immigration', 'remote'],
      faqTitle: 'Dúvidas frequentes sobre Nômade Digital no Brasil',
      faqs: [
        {
          question: 'Posso atender clientes brasileiros com visto de nômade digital?',
          answer:
            'Não. A modalidade de nômade digital destina-se exclusivamente a trabalho remoto prestado para empregadores ou clientes sediados fora do Brasil, sem vínculo empregatício local.',
        },
        {
          question: 'Quanto tempo vale a autorização de residência de nômade digital?',
          answer:
            'Em regra, a autorização inicial é concedida pelo prazo de até 1 ano, podendo ser renovada por igual período mediante comprovação da manutenção dos requisitos legais.',
        },
        {
          question: 'Cônjuge ou companheiro(a) pode acompanhar o nômade digital?',
          answer:
            'Sim, dependentes legais podem requerer autorização vinculada por reunião familiar, desde que a documentação de vínculo familiar (casamento ou união estável) esteja devidamente formalizada e apostilada.',
        },
      ],
      telegramPrefill:
        'Olá, Mateus! Li o guia sobre Visto de Nômade Digital no Brasil e gostaria de uma triagem inicial.',
      oabNote:
        'Guia informativo com base na legislação migratória brasileira vigente. A análise de cada caso depende da verificação documental individual e a decisão final compete às autoridades brasileiras.',
    },
    'family-reunion': {
      key: 'family-reunion',
      code: 'G-02',
      shortTitle: 'União Estável & Reunião Familiar',
      seoTitle: 'Residência por União Estável no Brasil | Mateus Szczepanski',
      metaDescription:
        'Como funciona a autorização de residência no Brasil por união estável, casamento ou filho brasileiro: documentos, cartório e regime de bens.',
      h1: 'Residência por União Estável e Reunião Familiar no Brasil',
      lead: 'Requisitos probatórios, escritura em cartório, escolha consciente do regime de bens e organização documental para casais binacionais.',
      legalBasis: 'Lei nº 13.445/2017 · Portaria Interministerial MJSP/MRE nº 12/2018 · Código Civil',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'A autorização de residência por reunião familiar permite que estrangeiros casados, em união estável comprovada ou com filho brasileiro residam legalmente no Brasil. Para casais não casados civilmente, a formalização da união estável em cartório — acompanhada da definição consciente do regime de bens e de provas documentais de convivência — é etapa central para segurança patrimonial e migratória.',
      comparisonTitle: 'Principais hipóteses de reunião familiar no Brasil',
      tableHeaders: ['Hipótese Legal', 'Documento Central', 'Atenção Jurídica e Patrimonial'],
      comparisonRows: [
        {
          col1: 'União estável com brasileiro(a) ou residente',
          col2: 'Escritura pública de união estável em cartório ou decisão judicial + provas de convivência',
          col3: 'Definir expressamente o regime de bens na escritura evita comunhão parcial involuntária',
        },
        {
          col1: 'Casamento civil (no Brasil ou no exterior)',
          col2: 'Certidão de casamento brasileira ou estrangeira apostilada e traduzida/transcrita',
          col3: 'Conferir validade de pacto antenupcial e transcrição consular quando casados fora do Brasil',
        },
        {
          col1: 'Prole brasileira (filho nascido no Brasil)',
          col2: 'Certidão de nascimento brasileira da criança + documentos de identificação do genitor',
          col3: 'Envolve também análise de guarda, autorizações de viagem internacional e documentação civil',
        },
      ],
      checklistTitle: 'O que organizar antes de ir ao cartório ou à Polícia Federal',
      checklistItems: [
        {
          title: 'Identificação e estado civil regularizados',
          detail:
            'Passaporte válido, certidão de nascimento (e de divórcio, se aplicável) com Apostila de Haia e tradução juramentada no Brasil.',
        },
        {
          title: 'Definição do regime de bens do casal',
          detail:
            'Análise jurídica prévia entre separação total, comunhão parcial ou participação final nos aquestos — essencial para casais com bens ou empresas no exterior.',
        },
        {
          title: 'Provas materiais de convivência (para união estável)',
          detail:
            'Comprovantes de residência em comum, conta conjunta, plano de saúde, declarações fiscais ou contratos que corroborem a união duradoura.',
        },
        {
          title: 'Antecedentes criminais e declarações formais',
          detail:
            'Certidões negativas dentro do prazo regulamentar e declarações exigidas pelo órgão migratório.',
        },
      ],
      pitfallsTitle: 'Riscos frequentes em processos de casais binacionais',
      pitfalls: [
        'Assinar escritura padrão de união estável em cartório sem discutir o regime de bens, gerando exposição patrimonial indesejada.',
        'Apresentar certidões estrangeiras sem tradução juramentada ou com divergências de grafia de nomes e sobrenomes (muito comum na transliteração do cirílico).',
        'Achar que a escritura de união estável isolada dispensa comprovações adicionais exigidas no protocolo migratório.',
      ],
      relatedServices: ['immigration', 'family'],
      faqTitle: 'Dúvidas frequentes sobre Reunião Familiar e União Estável',
      faqs: [
        {
          question: 'A residência por reunião familiar permite trabalhar no Brasil?',
          answer:
            'Sim. Após a concessão da autorização de residência e o registro regular (CRNM), o imigrante passa a ter direito ao exercício de atividade laboral no Brasil em igualdade de condições, observadas as normas da profissão.',
        },
        {
          question: 'Se o nome no passaporte russo/estrangeiro tiver grafia diferente da certidão, há problema?',
          answer:
            'Divergências de transliteração são muito comuns e podem gerar exigências em cartórios e na Polícia Federal. Conferir e padronizar as traduções juramentadas antes do protocolo evita atrasos.',
        },
        {
          question: 'Casais estrangeiros onde um já tem residência no Brasil também podem pedir reunião familiar?',
          answer:
            'Sim. A reunião familiar abrange tanto vínculos com cidadão brasileiro quanto com imigrante que já seja titular de autorização de residência válida no Brasil.',
        },
      ],
      telegramPrefill:
        'Olá, Mateus! Li o guia sobre União Estável e Reunião Familiar no Brasil e gostaria de solicitar uma triagem inicial.',
      oabNote:
        'Material informativo. Requisitos específicos variam conforme a situação civil do casal e a unidade de atendimento competente, sem promessa de resultado.',
    },
    'foreign-property': {
      key: 'foreign-property',
      code: 'G-03',
      shortTitle: 'Imóvel para Estrangeiros',
      seoTitle: 'Estrangeiro Comprar ou Alugar Imóvel no Brasil | Guia',
      metaDescription:
        'Regras para estrangeiro comprar ou alugar imóvel no Brasil: CPF, due diligence da matrícula, caução, Lei do Inquilinato e escritura.',
      h1: 'Comprar ou Alugar Imóvel no Brasil Sendo Estrangeiro',
      lead: 'O que a lei brasileira permite, documentos obrigatórios (CPF e certidões), garantias de aluguel e auditoria prévia antes de pagar sinal.',
      legalBasis: 'Lei nº 8.245/1991 (Lei do Inquilinato) · Código Civil · Lei nº 5.709/1971 (imóveis rurais)',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'Estrangeiros — mesmo sem residência permanente no Brasil — podem alugar ou comprar imóveis urbanos no país, desde que possuam CPF regular e documentação civil formalizada. Na compra, a análise jurídica prévia da matrícula e das certidões dos vendedores (due diligence) é indispensável antes de transferir qualquer sinal; na locação, a Lei do Inquilinato proíbe exigir mais de uma garantia simultânea.',
      comparisonTitle: 'Locação vs. Compra de Imóvel por Estrangeiros no Brasil',
      tableHeaders: ['Aspecto', 'Locação Residencial / Comercial', 'Compra e Venda de Imóvel Urbano'],
      comparisonRows: [
        {
          col1: 'Documentação básica',
          col2: 'Passaporte/CRNM, CPF e comprovante de renda ou garantia locatícia',
          col3: 'CPF ativo, passaporte, certidão de estado civil apostilada/traduzida e procuração se à distância',
        },
        {
          col1: 'Principal ponto de risco',
          col2: 'Cumulação ilegal de garantias, devolução de caução e multa desproporcional',
          col3: 'Dívidas ocultas do vendedor, penhoras, irregularidades na matrícula ou débito de condomínio',
        },
        {
          col1: 'Formalização',
          col2: 'Contrato escrito + laudo de vistoria detalhado com fotos na entrada',
          col3: 'Contrato de promessa + Escritura Pública em Cartório + Registro na Matrícula',
        },
        {
          col1: 'Restrição legal especial',
          col2: 'Submetida à Lei do Inquilinato (prazo típico de 30 meses ou temporada até 90 dias)',
          col3: 'Imóveis rurais e faixa de fronteira têm restrições legais próprias para estrangeiros',
        },
      ],
      checklistTitle: 'Checklist de segurança antes de assinar ou transferir valores',
      checklistItems: [
        {
          title: 'Matrícula atualizada do imóvel (emitida há menos de 30 dias)',
          detail:
            'Confirma quem é o verdadeiro proprietário registral e revela hipotecas, penhoras, usufruto ou bloqueios judiciais.',
        },
        {
          title: 'Certidões negativas dos vendedores (compra e venda)',
          detail:
            'Verificação de ações cíveis, trabalhistas, execuções fiscais e certidão de quitação condominial e de IPTU.',
        },
        {
          title: 'Conferência da garantia única na locação',
          detail:
            'A Lei do Inquilinato permite apenas UMA garantia (caução de até 3 meses, seguro-fiança ou fiador). Exigir duas garantias juntas é ilegal.',
        },
        {
          title: 'Regras claras de câmbio e pagamento internacional',
          detail:
            'Na aquisição com recursos do exterior, o contrato deve prever prazos realistas para fechamento de câmbio e comprovação de origem lícita.',
        },
      ],
      pitfallsTitle: 'Armadilhas frequentes no mercado imobiliário brasileiro',
      pitfalls: [
        'Pagar sinal (arras) em promessa de compra e venda antes de fazer due diligence do vendedor e da matrícula.',
        'Achar que o "contrato de gaveta" ou apenas a escritura sem registro no Cartório de Registro de Imóveis transfere a propriedade (no Brasil, só é dono quem registra).',
        'Assinar contrato de aluguel sem laudo de vistoria minucioso ou com cláusula de multa integral em vez de multa proporcional ao tempo restante.',
      ],
      relatedServices: ['real-estate', 'contracts'],
      faqTitle: 'Dúvidas sobre imóveis para estrangeiros no Brasil',
      faqs: [
        {
          question: 'Comprar um imóvel no Brasil dá direito automático a visto ou residência?',
          answer:
            'Não é automático, mas existe uma modalidade específica de autorização de residência por investimento imobiliário no Brasil que exige valores mínimos legais, transferência formal de capital externo e cumprimento de regras específicas analisadas caso a caso.',
        },
        {
          question: 'Posso comprar imóvel no Brasil estando no exterior?',
          answer:
            'Sim, mediante procuração pública específica outorgada em consulado brasileiro ou via cartório com Apostila de Haia e tradução juramentada, acompanhada de CPF regular e due diligence prévia.',
        },
        {
          question: 'Qual o limite legal da caução em dinheiro no aluguel?',
          answer:
            'Pela Lei nº 8.245/1991, a caução em dinheiro não pode exceder o equivalente a 3 meses de aluguel e deve ser depositada em conta poupança autorizada, revertendo os benefícios ao locatário ao fim da locação sem pendências.',
        },
      ],
      telegramPrefill:
        'Olá, Mateus! Li o guia sobre Compra e Locação de Imóvel por Estrangeiros no Brasil e gostaria de uma triagem inicial.',
      oabNote:
        'Orientação informativa geral. Cada imóvel e contrato possui particularidades registrais e municipais que exigem análise documental individual.',
    },
    'foreign-company': {
      key: 'foreign-company',
      code: 'G-04',
      shortTitle: 'Empresa para Estrangeiros',
      seoTitle: 'Abrir Empresa no Brasil Sendo Estrangeiro | Guia',
      metaDescription:
        'Como estrangeiro pode abrir ou ser sócio de empresa no Brasil: CPF, procurador residente, LTDA/SLU, Contrato Social e governança.',
      h1: 'Como Estrangeiro Pode Abrir Empresa no Brasil',
      lead: 'Requisitos societários para sócios estrangeiros residentes ou não residentes, papel do procurador no Brasil, Contrato Social e proteção entre sócios.',
      legalBasis: 'Código Civil Brasileiro · IN DREI nº 81/2020 · Normas da Receita Federal (CPF/CNPJ)',
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      answerFirst:
        'Estrangeiros — residentes no Brasil ou vivendo no exterior — podem abrir empresa (como SLU unipessoal ou LTDA) ou deter participação societária em negócios brasileiros. Para sócio domiciliado no exterior, a lei exige inscrição no CPF e a nomeação de procurador residente no Brasil com poderes para receber citações; o Contrato Social e o Acordo de Sócios protegem direitos, administração e saída.',
      comparisonTitle: 'Sócio Estrangeiro Residente vs. Não Residente no Brasil',
      tableHeaders: ['Requisito', 'Estrangeiro Residente (com CRNM)', 'Estrangeiro Não Residente (no exterior)'],
      comparisonRows: [
        {
          col1: 'Pode deter 100% da empresa (SLU)?',
          col2: 'Sim, observadas restrições setoriais específicas da lei brasileira',
          col3: 'Sim, mediante procuração pública a representante residente no Brasil',
        },
        {
          col1: 'Pode ser administrador da empresa?',
          col2: 'Sim, diretamente no Contrato Social',
          col3: 'Exige cumprimento de regras específicas de representação/procuração para atos no país',
        },
        {
          col1: 'Documentação de origem',
          col2: 'CPF, CRNM válida e comprovante de residência no Brasil',
          col3: 'CPF, passaporte e procuração pública com Apostila de Haia e tradução juramentada',
        },
        {
          col1: 'Integração operacional',
          col2: 'Advogado (contrato/governança) + Contador (tributação/CNPJ)',
          col3: 'Advogado + Contador + banco/câmbio para remessa formal de capital (RDE-IED quando aplicável)',
        },
      ],
      checklistTitle: 'Passos jurídicos antes de registrar o CNPJ',
      checklistItems: [
        {
          title: 'Regularização do CPF do sócio estrangeiro',
          detail:
            'Indispensável para constar no quadro societário na Junta Comercial e perante a Receita Federal.',
        },
        {
          title: 'Procuração societária com poderes legais corretos',
          detail:
            'Para sócios no exterior, o instrumento deve conter expressamente poderes para receber citações judiciais e representar o sócio em atos societários.',
        },
        {
          title: 'Contrato Social sob medida + Acordo de Sócios',
          detail:
            'Definir alçadas de assinatura, distribuição de lucros, propriedade intelectual, entrada/saída de sócios e solução de impasses antes do negócio faturar.',
        },
        {
          title: 'Alinhamento entre jurídico e contabilidade',
          detail:
            'Escolha de CNAEs e regime tributário feita em conjunto com contador brasileiro habilitado, garantindo aderência jurídica e fiscal.',
        },
      ],
      pitfallsTitle: 'Erros comuns na abertura de empresas por estrangeiros',
      pitfalls: [
        'Usar contrato social genérico de abertura sem regras de saída, diluição, propriedade intelectual ou morte/incapacidade de sócio.',
        'Outorgar procuração ampla demais sem limites claros de poderes ou sem definir responsabilidades do procurador residente.',
        'Abrir conta bancária ou transferir capital do exterior sem alinhar o registro cambial adequado.',
      ],
      relatedServices: ['entrepreneur', 'contracts'],
      faqTitle: 'Dúvidas sobre abrir empresa no Brasil sendo estrangeiro',
      faqs: [
        {
          question: 'Preciso de um sócio brasileiro para abrir empresa no Brasil?',
          answer:
            'Na grande maioria das atividades econômicas, não. A Sociedade Limitada Unipessoal (SLU) permite que um único sócio — inclusive estrangeiro — detenha 100% do capital, respeitadas apenas atividades restritas por lei (como certas áreas de mídia, aviação ou faixa de fronteira).',
        },
        {
          question: 'Abrir empresa no Brasil dá visto de residência automaticamente?',
          answer:
            'Não. A abertura de CNPJ por si só não concede residência migratória. Existe uma via própria de autorização de residência para investidor pessoa física vinculada a investimento mínimo legal e plano de negócios específico.',
        },
        {
          question: 'Qual a diferença entre o papel do advogado e o do contador na abertura?',
          answer:
            'O contador conduz o registro fiscal, enquadramento tributário e obrigações mensais; o advogado estrutura a segurança societária (Contrato Social, Acordo de Sócios, procurações, contratos com clientes e proteção de direitos).',
        },
      ],
      telegramPrefill:
        'Olá, Mateus! Li o guia sobre Abertura de Empresa no Brasil para Estrangeiros e gostaria de uma triagem inicial.',
      oabNote:
        'Conteúdo informativo de estruturação jurídica. Questões contábeis e tributárias são coordenadas em conjunto com contador habilitado no Brasil.',
    },
  },
  glossary: {
    seoTitle: 'Glossário Jurídico do Brasil | Mateus Szczepanski',
    metaDescription:
      'Glossário jurídico brasileiro para estrangeiros: CPF, CRNM, Cartório, Matrícula, Escritura Pública, Apostila de Haia, União Estável e CNPJ.',
    h1: 'Glossário Jurídico Brasileiro para Estrangeiros',
    lead: 'Tradução prática dos termos de cartório, imigração, imóveis e negócios que mais geram dúvidas para quem vem ou investe no Brasil.',
    answerFirst:
      'Este glossário reúne definições objetivas dos 12 termos mais frequentes nos procedimentos jurídicos, notariais e migratórios do Brasil — incluindo CPF, CRNM, Apostila de Haia, Tradução Juramentada, Cartório, Matrícula do Imóvel, Escritura Pública, Procuração, União Estável, Caução, CNPJ e OAB — para dar autonomia a estrangeiros e empreendedores.',
    categoriesLabel: 'Filtrar termos',
    practicalLabel: 'Na prática',
    relatedLinkLabel: 'Ver frente jurídica relacionada',
    terms: [
      {
        id: 'cpf',
        termCode: 'CPF',
        term: 'CPF — Cadastro de Pessoas Físicas',
        localLabel: 'Receita Federal',
        category: 'Identificação',
        definition:
          'Número individual de identificação fiscal emitido pela Receita Federal do Brasil. É exigido de brasileiros e estrangeiros (residentes ou não) para alugar ou comprar imóveis, abrir empresa, assinar contratos formais e realizar operações financeiras.',
        practicalNote:
          'Ter CPF não torna automaticamente o estrangeiro residente fiscal no Brasil, mas é pré-requisito para quase todo ato civil e patrimonial.',
        relatedService: 'immigration',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'crnm',
        termCode: 'CRNM',
        term: 'CRNM — Carteira de Registro Nacional Migratório',
        localLabel: 'Polícia Federal',
        category: 'Imigração',
        definition:
          'Documento oficial de identidade do estrangeiro residente no Brasil (antigo RNE), emitido pela Polícia Federal após o registro do visto temporário ou da autorização de residência.',
        practicalNote:
          'Atenção rigorosa ao prazo legal de registro após a entrada com visto ou publicação do deferimento no Diário Oficial.',
        relatedService: 'immigration',
        relatedGuide: 'digital-nomad',
      },
      {
        id: 'apostila-haia',
        termCode: 'HAIA',
        term: 'Apostila de Haia',
        localLabel: 'Convenção de Haia',
        category: 'Documentação',
        definition:
          'Certificação internacional emitida no país de origem que autentica a assinatura e o selo de um documento público estrangeiro para que tenha validade legal no Brasil.',
        practicalNote:
          'Deve ser feita no país que emitiu o documento antes da tradução juramentada no Brasil. Países fora da Convenção exigem legalização consular.',
        relatedService: 'immigration',
        relatedGuide: 'digital-nomad',
      },
      {
        id: 'traducao-juramentada',
        termCode: 'TRAD',
        term: 'Tradução Juramentada',
        localLabel: 'Tradutor Público',
        category: 'Documentação',
        definition:
          'Tradução oficial com fé pública realizada por Tradutor Público e Intérprete Comercial matriculado em Junta Comercial brasileira, obrigatória para documentos estrangeiros apresentados a órgãos públicos, cartórios ou tribunais.',
        practicalNote:
          'Traduções livres ou feitas no exterior normalmente não são aceitas por cartórios nem pela Polícia Federal.',
        relatedService: 'immigration',
        relatedGuide: 'family-reunion',
      },
      {
        id: 'cartorio',
        termCode: 'CART',
        term: 'Cartório (Tabelionato e Registro)',
        localLabel: 'Serviço Extrajudicial',
        category: 'Extrajudicial',
        definition:
          'Serventia extrajudicial brasileira delegada pelo Poder Público responsável por lavrar escrituras públicas, procurações, reconhecimentos de firma, registros civis (nascimentos/casamentos) e registros de imóveis.',
        practicalNote:
          'No Brasil há cartórios distintos por função: Tabelionato de Notas (escrituras/procurações), Registro Civil e Registro de Imóveis.',
        relatedService: 'family',
      },
      {
        id: 'matricula',
        termCode: 'MATR',
        term: 'Matrícula do Imóvel',
        localLabel: 'Registro de Imóveis',
        category: 'Imobiliário',
        definition:
          'Certidão oficial mantida pelo Cartório de Registro de Imóveis que funciona como o histórico completo de um imóvel: proprietários atuais e anteriores, metragem, hipotecas, penhoras e restrições.',
        practicalNote:
          'Nunca pague sinal de compra sem analisar a certidão de matrícula atualizada (emitida há menos de 30 dias).',
        relatedService: 'real-estate',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'escritura-publica',
        termCode: 'ESCR',
        term: 'Escritura Pública',
        localLabel: 'Tabelionato de Notas',
        category: 'Imobiliário & Família',
        definition:
          'Instrumento público lavrado por tabelião que formaliza negócios jurídicos solenes — como compra e venda de imóveis acima de 30 salários mínimos, união estável, pacto antenupcial, divórcio ou inventário consensual.',
        practicalNote:
          'Na compra de imóvel, a escritura pública precisa ser posteriormente registrada na matrícula para efetivamente transferir a propriedade.',
        relatedService: 'real-estate',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'procuracao-publica',
        termCode: 'PROC',
        term: 'Procuração Pública',
        localLabel: 'Representação Legal',
        category: 'Extrajudicial',
        definition:
          'Documento lavrado em cartório ou consulado brasileiro pelo qual uma pessoa concede poderes específicos a um representante no Brasil para assinar atos, comprar imóvel ou representar sócio residente no exterior.',
        practicalNote:
          'Deve ter poderes delimitados e prazo definido para evitar exposição desnecessária.',
        relatedService: 'entrepreneur',
        relatedGuide: 'foreign-company',
      },
      {
        id: 'uniao-estavel',
        termCode: 'UNES',
        term: 'União Estável',
        localLabel: 'Direito de Família',
        category: 'Família',
        definition:
          'Entidade familiar reconhecida pela lei brasileira configurada pela convivência pública, contínua e duradoura com objetivo de constituição de família, podendo ser formalizada em escritura pública com escolha de regime de bens.',
        practicalNote:
          'Muito utilizada por casais binacionais — definir o regime de bens expressamente na escritura é essencial.',
        relatedService: 'family',
        relatedGuide: 'family-reunion',
      },
      {
        id: 'caucao-inquilinato',
        termCode: 'LOC',
        term: 'Lei do Inquilinato e Caução',
        localLabel: 'Lei nº 8.245/1991',
        category: 'Imobiliário',
        definition:
          'Legislação que regula aluguéis urbanos no Brasil. Permite apenas uma modalidade de garantia por contrato (ex.: caução de até 3 meses de aluguel, fiador ou seguro-fiança) e determina multa proporcional em caso de saída antecipada.',
        practicalNote:
          'A exigência simultânea de caução + fiador ou caução acima de 3 aluguéis contraria a Lei do Inquilinato.',
        relatedService: 'real-estate',
        relatedGuide: 'foreign-property',
      },
      {
        id: 'cnpj-contrato-social',
        termCode: 'CNPJ',
        term: 'CNPJ e Contrato Social',
        localLabel: 'Direito Societário',
        category: 'Empresas',
        definition:
          'O CNPJ é o registro fiscal da empresa na Receita Federal; o Contrato Social é o ato constitutivo registrado na Junta Comercial que define sócios, quotas, capital, objeto e regras de administração.',
        practicalNote:
          'Quando há mais de um sócio ou investidor, o Contrato Social deve ser complementado por um Acordo de Sócios.',
        relatedService: 'entrepreneur',
        relatedGuide: 'foreign-company',
      },
      {
        id: 'oab-sigilo',
        termCode: 'OAB',
        term: 'OAB e Sigilo Profissional',
        localLabel: 'Provimento 205/2021',
        category: 'Ética Legal',
        definition:
          'A Ordem dos Advogados do Brasil (OAB) regula o exercício privativo da advocacia no país. Todo advogado ativo possui número verificável (ex.: OAB/RS 117.903), dever de sigilo profissional e proibição ética de prometer resultado.',
        practicalNote:
          'Sempre verifique o número da OAB antes de contratar assessoria jurídica no Brasil — despachantes não substituem advogados.',
        relatedService: 'contracts',
      },
    ],
  },
};
