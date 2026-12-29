<a href="https://portif-lio.joaositta28.workers.dev"><picture><source media="(max-width: 600px)" srcset="img/abertura-cel.webp"><img src="img/abertura.webp" width="100%" alt="João Victor Sitta. Do vaso ao algoritmo. Desenvolvedor full stack: sistemas, integrações e agentes de IA, do banco à tela."></picture></a>

<p align="center">
  <a href="https://portif-lio.joaositta28.workers.dev"><b>Portfólio</b></a> &nbsp;·&nbsp;
  <a href="https://portif-lio.joaositta28.workers.dev/curriculo-joao-victor-sitta.pdf"><b>Currículo</b></a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/joao-victor-sitta/"><b>LinkedIn</b></a> &nbsp;·&nbsp;
  <a href="https://portif-lio.joaositta28.workers.dev/#contato"><b>Contato</b></a>
</p>

> Sou um menino que começou a fabricar vasos de cimento com 14 anos pra ajudar em casa, porque sentia obrigação de ajudar e gostava muito de estudar.

O vaso virou negócio, o [Menino do Vaso](https://meninodovaso.com.br), que toco até hoje em São Carlos (SP). E foi nele que comecei a transformar problema em sistema: a loja virtual, o CRM e os disparos de WhatsApp que ele usa, eu construí.

<picture><source media="(max-width: 600px)" srcset="img/historia-cel.webp"><img src="img/historia.webp" width="100%" alt="Minha trajetória. 2018, vaso: uma forma de cimento, aos 14 anos. Até 2021, avião: manutenção de aeronaves no IFSP. Até 2024, circuito: Análise de Sistemas de dia e Mecatrônica à noite. Hoje, sistema: CRM, integrações e assistente de IA em produção."></picture>

Hoje sou desenvolvedor full stack na **[Entende.ai](https://portif-lio.joaositta28.workers.dev/experience/entende-ai)**. Assumi o CRM em cerca de 20% e o levei a 100% em um mês. Também criei o assistente de IA do Hub, hoje um dos principais produtos da empresa. Como freelance na **[Draiven](https://portif-lio.joaositta28.workers.dev/experience/draiven)**, faço automações de WhatsApp e Instagram.

## O que sei fazer

<picture><source media="(max-width: 600px)" srcset="img/stack-cel.webp"><img src="img/stack.webp" width="100%" alt="Interface: TypeScript, React, Tailwind e Astro. Servidor: Node.js, Edge Functions e Workers. Dados: PostgreSQL com RLS, Supabase e MySQL. Agentes de IA: Python, LangChain, LangGraph e Claude. Automação: n8n, WhatsApp e Shopify. Nuvem: AWS, Docker e Cloudflare."></picture>

## O que construí, e por que assim

Todo projeto tem uma escolha difícil e um preço. Aqui estão os meus.

<a href="https://portif-lio.joaositta28.workers.dev/projetos/agromonitor"><picture><source media="(max-width: 600px)" srcset="img/agro-cel.webp"><img src="img/agro.webp" width="100%" alt="AgroMonitor: mapa de temperatura dentro do silo"></picture></a>

**Decisão:** sem leitura do sensor, a tela diz que não há leitura. Um número inventado daria uma segurança falsa.<br>
**Preço:** a tela fica vazia quando a central para de enviar.<br>
**Limite:** é um protótipo com dados simulados, e um agrônomo ainda precisa validar os alertas.

[Abrir](https://agromonitor.joaositta28.workers.dev) · [Código](https://github.com/victorsitta/AgroMonitor) · [Vídeo de 2 minutos](https://portif-lio.joaositta28.workers.dev/projetos/agromonitor#video)

<br>

<a href="https://meninodovaso.com.br"><picture><source media="(max-width: 600px)" srcset="img/loja-cel.webp"><img src="img/loja.webp" width="100%" alt="Menino do Vaso: construtor visual da loja e a loja no celular"></picture></a>

**Decisão:** frete, cupom e promoção são recalculados no servidor. O que a tela mostra não decide o valor cobrado.<br>
**Preço:** mais uma ida ao servidor no fechamento do pedido.<br>
**Limite:** uma loja real em uso, a minha. O código é privado.

[Visitar a loja](https://meninodovaso.com.br) · [Ver as telas](https://portif-lio.joaositta28.workers.dev/projetos/plataforma-de-lojas)

<br>

<a href="https://portif-lio.joaositta28.workers.dev/projetos/vida-acolhimento"><picture><source media="(max-width: 600px)" srcset="img/vida-cel.webp"><img src="img/vida.webp" width="100%" alt="VIDA+: conversa entre uma pessoa e um voluntário"></picture></a>

**Decisão:** a permissão fica no banco (RLS), não só na tela. Cada papel lê apenas o que pode, mesmo se a tela tiver um erro.<br>
**Preço:** toda tabela nova precisa nascer com a sua regra.<br>
**Limite:** demonstração, ainda sem testes automatizados. Construí sozinho, com as ideias de uma turma de enfermagem.

[Abrir](https://vidamais-digital.netlify.app) · [Código](https://github.com/victorsitta/vida-acolhimento-digital) · [Regras do banco](https://github.com/victorsitta/vida-acolhimento-digital/tree/main/supabase)

<br>

<a href="https://portif-lio.joaositta28.workers.dev/projetos/lovedev-hub"><picture><source media="(max-width: 600px)" srcset="img/hub-cel.webp"><img src="img/hub.webp" width="100%" alt="LoveDev Hub: funil de vendas"></picture></a>

**Decisão:** um cadastro de contatos para todos os módulos. O cliente do CRM é o mesmo das finanças e da loja.<br>
**Preço:** mudar esse cadastro mexe em todos os módulos.<br>
**Limite:** só o módulo de vendas tem uso real hoje. O código é privado.

[Ver as telas](https://portif-lio.joaositta28.workers.dev/projetos/lovedev-hub)

## Agentes de IA

- **[Nexus](https://github.com/victorsitta/Portf-lio)**, o agente do meu portfólio. Um modelo pequeno pesquisa e um maior escreve, num grafo próprio em TypeScript. Se a IA cair, um agente local responde. [Converse com ele](https://portif-lio.joaositta28.workers.dev)
- **[CloudScale](https://github.com/victorsitta/CloudScale-SaaS-Solutions)**, RAG sobre documentos. Responde citando a fonte e avisa quando não encontra. [Abrir](https://cloudscalesolutions.streamlit.app)
- **[Pesquisa multiagente](https://github.com/victorsitta/Agentes-inteligentes-langchain-langgraph)**, com LangGraph. Um agente busca na web, outro em artigos, e um terceiro junta tudo.
- **[RAG no n8n](https://portif-lio.joaositta28.workers.dev/projetos/agente-rag-n8n)**. Consulta documentos e MySQL e responde no Telegram.

<details>
<summary><b>Mais projetos e estudos</b></summary>
<br>

- [Renda Visível](https://portif-lio.joaositta28.workers.dev/projetos/cpf-invisivel): avalia a regularidade financeira de quem trabalha por conta ([abrir](https://cpf-invisivel.vercel.app))
- [SaaS serverless na AWS](https://github.com/victorsitta/CloudFormation-TCC): a infraestrutura do meu TCC descrita em CloudFormation
- [StudyQuest](https://github.com/victorsitta/StudyQuest): estudo em formato de jogo para estudantes com TDAH e autismo
- [EcoS](https://github.com/victorsitta/Ecos-Projeto-Integrador): sustentabilidade em formato de jogo, projeto em grupo
- Estudos em Python: [redes bayesianas](https://github.com/victorsitta/Bayesian-Customer-Intelligence-BCI-), [busca A*](https://github.com/victorsitta/Sistema-recomendacao-produtos-a-star), [lógica proposicional](https://github.com/victorsitta/PneumoLogic-AI) e [cadeias de Markov](https://github.com/victorsitta/NuvemDeMarkov)

</details>

## Formação e reconhecimento

<p align="center">
  <a href="https://www.credly.com/users/joao-sitta.f56f3ec0"><img src="img/aws-aip.png" height="96" alt="AWS Certified AI Practitioner"></a>&nbsp;
  <a href="https://www.credly.com/users/joao-sitta.f56f3ec0"><img src="img/aws-ccp.png" height="96" alt="AWS Certified Cloud Practitioner"></a>&nbsp;
  <a href="https://www.credly.com/users/joao-sitta.f56f3ec0"><img src="img/aws-restart.png" height="96" alt="AWS re/Start Graduate"></a>
</p>

Duas certificações AWS, tecnólogo em Análise e Desenvolvimento de Sistemas (UNINTER) e dois cursos técnicos: Mecatrônica (ETEC) e Manutenção de Aeronaves (IFSP). No Transforme-se, da Serasa Experian, recebi o prêmio Desempenho Nota 1000 e o Colega para Toda Hora, este votado pela turma. [Ver os certificados](https://portif-lio.joaositta28.workers.dev/certificacoes)

> O que mais se destaca nele é sua mentalidade: está sempre buscando oportunidades para aprender mais, superar desafios e ampliar seus conhecimentos.

Analista de dados, meu mentor no Transforme-se. [Ler as outras recomendações](https://portif-lio.joaositta28.workers.dev/sobre)
