// Conteúdo transcrito dos arquivos "Questionário A/B/C - V1.docx".
// Tipos: "unica" (uma opção), "multipla" (várias; max opcional), "aberta" (texto).
// Opção com detalhe: { t: "Outro", detalhe: "Qual?" } abre um campo de texto ao marcar.

const AVISO =
  'A participação é voluntária. Não serão informados nomes, diagnósticos identificáveis ou outros dados pessoais de pacientes.'

const outro = { t: 'Outro', detalhe: 'Qual?' }

export const QUESTIONARIOS = [
  {
    id: 'A',
    publico: 'Terapeutas e profissionais clínicos',
    titulo: 'Questionário A — Terapeutas e profissionais clínicos',
    aviso: AVISO,
    objetivo:
      'Compreender como os profissionais identificam dificuldades no cotidiano do atendimento, acompanham a evolução dos pacientes e registram informações clínicas.',
    apresentacao:
      'Olá! Estamos realizando esta pesquisa acadêmica para compreender melhor a rotina dos profissionais que trabalham com desenvolvimento e acompanhamento terapêutico, sua rotina, o acompanhamento e o registro da evolução dos pacientes.',
    blocos: [
      {
        titulo: 'Perfil profissional',
        perguntas: [
          { id: 'A1', t: 'Qual é a sua área de atuação?', tipo: 'unica', opcoes: [
            'Psicologia', 'Terapia ocupacional', 'Fonoaudiologia', 'Fisioterapia',
            'Psicopedagogia/Pedagogia', 'Análise do comportamento/ABA', { t: 'Outra', detalhe: 'Qual?' }] },
          { id: 'A2', t: 'Em qual contexto você atua?', tipo: 'unica', opcoes: [
            'Clínica multidisciplinar', 'Clínica especializada', 'Consultório particular',
            'Atendimento domiciliar', 'Escola ou instituição', { t: 'Mais de um contexto', detalhe: 'Quais?' }] },
          { id: 'A3', t: 'Há quanto tempo você atua profissionalmente?', tipo: 'unica', opcoes: [
            'Menos de 1 ano', 'De 1 a 3 anos', 'De 4 a 7 anos', 'Mais de 7 anos'] },
        ],
      },
      {
        titulo: 'Registros e rotina clínica',
        perguntas: [
          { id: 'A4', t: 'Como você registra atualmente as informações de cada sessão?', tipo: 'unica', opcoes: [
            'Fichas ou cadernos físicos', 'Planilhas', 'Documentos digitais',
            { t: 'Sistema especializado', detalhe: 'Qual?' },
            { t: 'Aplicativos de mensagens', detalhe: 'Qual?' },
            { t: 'Combinação de ferramentas', detalhe: 'Quais?' }, outro] },
          { id: 'A5', t: 'Quais são as principais dificuldades que você enfrenta ao registrar e organizar as informações das sessões?', tipo: 'aberta' },
          { id: 'A6', t: 'Como você acompanha a evolução dos pacientes ao longo do tempo?', tipo: 'multipla', opcoes: [
            'Anotações de sessão', 'Comparação entre avaliações', 'Metas e indicadores de habilidades',
            'Gráficos ou relatórios', 'Discussões com a equipe', outro] },
          { id: 'A7', t: 'Com que frequência você enfrenta dificuldades para localizar informações antigas, comparar resultados ou acompanhar metas terapêuticas?', tipo: 'unica', escala: true, opcoes: [
            'Nunca', 'Raramente', 'Às vezes', 'Frequentemente', 'Quase sempre'] },
          { id: 'A8', t: 'Quanto tempo você costuma gastar com registros, organização de dados e elaboração de relatórios fora do atendimento direto?', tipo: 'unica', opcoes: [
            'Até 30 minutos por dia', 'De 31 a 60 minutos', 'De 1 a 2 horas', 'Mais de 2 horas',
            'Varia muito ou não consigo estimar'] },
        ],
      },
      {
        titulo: 'Impacto e oportunidades',
        perguntas: [
          { id: 'A9', t: 'Pode relatar uma situação recente em que uma dificuldade de registro, organização ou acesso às informações atrapalhou seu trabalho?', tipo: 'aberta' },
          { id: 'A10', t: 'Como você compartilha informações sobre a evolução do paciente com outros profissionais, coordenadores ou familiares? O que costuma funcionar bem e o que gera dificuldades?', tipo: 'aberta' },
          { id: 'A11', t: 'Se pudesse melhorar uma única etapa da sua rotina clínica, qual seria e por quê?', tipo: 'aberta' },
          { id: 'A12', t: 'Quais recursos digitais seriam mais úteis para o seu trabalho?', tipo: 'multipla', max: 3, opcoes: [
            'Registro simples das sessões', 'Organização centralizada do histórico do paciente',
            'Acompanhamento de metas e indicadores', 'Visualização gráfica da evolução',
            'Geração de relatórios técnicos', 'Relatórios em linguagem acessível às famílias',
            'Compartilhamento controlado de informações', 'Lembretes e alertas', outro] },
          { id: 'A13', t: 'O que faria você adotar uma nova ferramenta digital para organizar seu trabalho? E o que poderia impedir essa adoção?', tipo: 'aberta' },
          { id: 'A14', t: 'Existe alguma necessidade importante da sua rotina clínica que ainda não foi contemplada nesta conversa?', tipo: 'aberta' },
        ],
      },
    ],
  },
  {
    id: 'B',
    publico: 'Coordenadores técnicos e administradores',
    titulo: 'Questionário B — Coordenadores técnicos e administradores de clínicas',
    aviso: AVISO,
    objetivo:
      'Compreender os desafios de coordenação, padronização dos registros, acompanhamento das equipes e integração das informações clínicas.',
    apresentacao:
      'Estamos realizando uma pesquisa sobre os desafios operacionais e clínicos de clínicas e equipes multidisciplinares. Queremos entender como as informações são organizadas, como a qualidade dos registros é acompanhada e quais melhorias poderiam tornar os processos mais eficientes.',
    blocos: [
      {
        titulo: 'Perfil e responsabilidade',
        perguntas: [
          { id: 'B1', t: 'Qual é a sua função principal?', tipo: 'unica', opcoes: [
            'Coordenação técnica', 'Supervisão clínica', 'Administração', 'Gestão operacional',
            'Coordenação e atendimento clínico', { t: 'Outra', detalhe: 'Qual?' }] },
          { id: 'B2', t: 'Quantos profissionais você acompanha ou administra diretamente?', tipo: 'unica', opcoes: [
            '1 a 5', '6 a 10', '11 a 20', 'Mais de 20', 'Não se aplica'] },
          { id: 'B3', t: 'Como as informações clínicas e operacionais da equipe são organizadas atualmente?', tipo: 'aberta' },
        ],
      },
      {
        titulo: 'Processos e controle de qualidade',
        perguntas: [
          { id: 'B4', t: 'Como você acompanha se os registros das sessões são preenchidos de forma adequada e padronizada?', tipo: 'aberta' },
          { id: 'B5', t: 'Quais dificuldades aparecem com maior frequência na gestão dos registros e das informações da equipe?', tipo: 'multipla', opcoes: [
            'Registros incompletos', 'Falta de padronização', 'Informações dispersas em diferentes ferramentas',
            'Atrasos nos registros', 'Dificuldade de acompanhar metas terapêuticas',
            'Dificuldade para comparar a evolução entre períodos', 'Retrabalho na elaboração de relatórios',
            'Problemas de comunicação entre profissionais', 'Dificuldade de acesso ou controle de permissões', outro] },
          { id: 'B6', t: 'Como você identifica que um plano terapêutico precisa ser revisto ou que um caso necessita de discussão pela equipe?', tipo: 'aberta' },
          { id: 'B7', t: 'Como são compartilhadas as informações entre os profissionais que acompanham o mesmo paciente? Quais são os principais obstáculos?', tipo: 'aberta' },
          { id: 'B8', t: 'Quanto tempo a equipe ou a coordenação dedica à conferência de registros, consolidação de informações e preparação de relatórios?', tipo: 'aberta', dica: 'Resposta aberta ou estimativa' },
        ],
      },
      {
        titulo: 'Gestão e tomada de decisão',
        perguntas: [
          { id: 'B9', t: 'Quais informações você gostaria de visualizar com mais facilidade para acompanhar a qualidade dos processos e a evolução dos atendimentos?', tipo: 'aberta' },
          { id: 'B10', t: 'Você já identificou problemas de comunicação, inconsistência nos registros ou falta de informações que exigiram retrabalho? Como a equipe resolveu a situação?', tipo: 'aberta' },
          { id: 'B11', t: 'Se pudesse corrigir um problema operacional ou clínico da equipe imediatamente, qual escolheria? Por quê?', tipo: 'aberta' },
          { id: 'B12', t: 'Quais funcionalidades ajudariam mais na coordenação?', tipo: 'multipla', max: 3, opcoes: [
            'Padronização dos registros', 'Painel de acompanhamento da equipe',
            'Acompanhamento de metas e indicadores clínicos', 'Histórico consolidado do paciente',
            'Relatórios automáticos', 'Alertas de registros pendentes',
            'Compartilhamento seguro entre profissionais autorizados', 'Indicadores de qualidade dos registros', outro] },
          { id: 'B13', t: 'O que dificultaria a implantação de um novo sistema na clínica?', tipo: 'multipla', opcoes: [
            'Resistência da equipe', 'Tempo necessário para treinamento', 'Custo',
            'Migração de registros existentes', 'Dificuldade de adaptação ao fluxo de trabalho',
            'Segurança e privacidade', 'Falta de infraestrutura', outro] },
          { id: 'B14', t: 'Quem participa da decisão de adotar uma nova ferramenta de gestão clínica? Qual é o seu papel nessa decisão?', tipo: 'aberta' },
          { id: 'B15', t: 'Que resultado concreto faria você considerar que um novo sistema melhorou a rotina da clínica?', tipo: 'aberta' },
        ],
      },
    ],
  },
  {
    id: 'C',
    publico: 'Proprietários e gestores',
    titulo: 'Questionário C — Proprietários (gestores responsáveis pela contratação)',
    aviso: AVISO,
    objetivo:
      'Identificar os desafios do negócio, os critérios de contratação de tecnologia, as barreiras financeiras e o valor percebido de uma plataforma de gestão clínica.',
    apresentacao:
      'Estamos pesquisando os desafios enfrentados por clínicas que oferecem atendimento terapêutico, especialmente na organização de informações, acompanhamento dos serviços e gestão das equipes. Queremos entender como os gestores avaliam soluções digitais e quais condições são importantes para sua adoção.',
    blocos: [
      {
        titulo: 'Perfil do negócio',
        perguntas: [
          { id: 'C1', t: 'Qual é o seu papel na clínica?', tipo: 'unica', opcoes: [
            'Proprietário(a)', 'Sócio(a)', 'Diretor(a)', 'Gestor(a) administrativo(a)',
            'Proprietário(a) e profissional clínico(a)', outro] },
          { id: 'C2', t: 'Quantos profissionais atuam na clínica?', tipo: 'unica', opcoes: [
            '1 a 5 profissionais', '6 a 10', '11 a 20', 'Mais de 20'] },
          { id: 'C3', t: 'Quais ferramentas a clínica utiliza atualmente para organizar informações clínicas e acompanhar sua operação?', tipo: 'aberta' },
        ],
      },
      {
        titulo: 'Problemas e impacto no negócio',
        perguntas: [
          { id: 'C4', t: 'Quais são hoje os maiores desafios para manter a clínica organizada e funcionando com eficiência?', tipo: 'aberta' },
          { id: 'C5', t: 'Como a clínica acompanha se os registros, relatórios e informações dos atendimentos estão atualizados e acessíveis às pessoas autorizadas?', tipo: 'aberta' },
          { id: 'C6', t: 'Quais situações geram mais retrabalho, desperdício de tempo ou dificuldade de gestão?', tipo: 'aberta' },
          { id: 'C7', t: 'Como você avalia a visibilidade que tem sobre os processos clínicos e a qualidade das informações utilizadas pela equipe?', tipo: 'unica', escala: true, opcoes: [
            'Muito satisfatória', 'Satisfatória', 'Parcialmente satisfatória', 'Pouco satisfatória',
            'Não tenho visibilidade suficiente'] },
          { id: 'C8', t: 'Quais consequências esses problemas podem trazer para o negócio?', tipo: 'multipla', exclusiva: 'Não percebo consequências relevantes', opcoes: [
            'Aumento do tempo gasto em tarefas administrativas', 'Retrabalho da equipe',
            'Dificuldade de acompanhar a qualidade dos atendimentos', 'Dificuldade de padronizar processos',
            'Problemas de comunicação', 'Dificuldade de demonstrar a evolução aos familiares',
            'Riscos relacionados ao acesso e à segurança das informações',
            'Não percebo consequências relevantes', { t: 'Outra', detalhe: 'Qual?' }] },
        ],
      },
      {
        titulo: 'Compra e adoção de tecnologia',
        perguntas: [
          { id: 'C9', t: 'A clínica já tentou resolver esses problemas com algum sistema, aplicativo ou processo interno? O que funcionou e o que não funcionou?', tipo: 'aberta' },
          { id: 'C10', t: 'Como você decide se vale a pena contratar uma nova solução tecnológica? Quais critérios pesam mais na decisão?', tipo: 'aberta' },
          { id: 'C11', t: 'Quais seriam os principais obstáculos para contratar e implantar um sistema novo?', tipo: 'multipla', opcoes: [
            'Preço', 'Dúvida sobre o retorno do investimento', 'Tempo de implantação', 'Resistência da equipe',
            'Necessidade de treinamento', 'Migração dos dados existentes', 'Segurança e privacidade',
            'Integração com ferramentas atuais', outro] },
          { id: 'C12', t: 'Quem precisa participar da decisão para que a contratação seja aprovada?', tipo: 'aberta' },
          { id: 'C13', t: 'Que evidências ou resultados você precisaria ver antes de contratar uma plataforma de gestão clínica?', tipo: 'aberta' },
        ],
      },
      {
        titulo: 'Avaliação de uma possível solução',
        perguntas: [
          { id: 'C14', t: 'Quais recursos de uma possível solução em desenvolvimento resolveriam problemas reais da sua clínica? Quais seriam menos relevantes? Por quê?', tipo: 'aberta' },
          { id: 'C15', t: 'Como você preferiria avaliar uma possível solução antes de assumir uma contratação?', tipo: 'multipla', opcoes: [
            'Demonstração do sistema', 'Período de teste', 'Projeto-piloto na clínica',
            'Apresentação de resultados de outras clínicas', 'Indicação de profissionais de confiança',
            { t: 'Outra forma', detalhe: 'Qual?' }] },
          { id: 'C16', t: 'Como sua clínica costuma contratar sistemas desse tipo?', tipo: 'unica', opcoes: [
            'Mensalidade fixa', 'Pagamento anual', 'Pagamento por profissional', 'Pagamento por unidade ou clínica',
            { t: 'Outro modelo', detalhe: 'Qual?' }, 'Nunca contratamos soluções desse tipo'] },
          { id: 'C17', t: 'Qual faixa de investimento mensal sua clínica consideraria viável para uma plataforma que comprovadamente resolvesse os problemas prioritários identificados?', tipo: 'unica', opcoes: [
            'Até R$ 100', 'R$ 101 a R$ 300', 'R$ 301 a R$ 500', 'R$ 501 a R$ 1.000', 'Acima de R$ 1.000',
            'Não sei avaliar sem conhecer melhor a solução'],
            nota: 'A resposta indica uma percepção inicial, não um compromisso de compra. O valor deve ser interpretado considerando o porte da clínica e o modelo de cobrança apresentado.' },
          { id: 'C18', t: 'Qual seria o principal motivo para você contratar, ou não, uma plataforma digital para organizar os registros clínicos?', tipo: 'aberta' },
        ],
      },
    ],
  },
]

export const rotulo = (o) => (typeof o === 'string' ? o : o.t)
export const detalheDe = (o) => (typeof o === 'string' ? null : o.detalhe || null)
