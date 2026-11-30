# Revisão crítica — 2026-11-29

Três revisores independentes leram o site montado (texto e código, sem ver as conclusões uns dos outros):
um recrutador técnico, um dono de pequena empresa e um dev sênior. Pedido do proprietário: "ser um crítico
absoluto", ver se tudo se conecta e se nada sai do contexto. Status: ✅ corrigido · 🔄 em andamento · ❓ depende do proprietário.

## Recrutador
- ✅ Três posts do blog mostravam "Rascunho, vou revisar antes de publicar" → nota removida.
- ✅ Hero não diz nível, empresa atual nem tem botões de Currículo/Contato.
- ✅ Na visão Recrutador, a Origem (vasos) vem antes do Resumo; seções demais.
- ✅ `/resumo` sem projetos e sem caminho de contato.
- ✅ "114 tecnologias" virou "tecnologias e conceitos, do trabalho aos estudos"; Docker saiu da "Stack principal" da home. ❓ Docker no currículo: onde foi usado?
- ❓ `/experience/*`: tamanho do time, papel e prazo do "20% → 100%" (cerca de 3 meses na Entende.ai).
- ❓ Tempo como dev e modelo de trabalho (remoto/híbrido), sem dizer "buscando emprego".
- 🔄 Páginas de projeto sem problema, papel, decisões e resultado; "Código aberto" sem link de código em alguns.
- ❓ Esconder da contagem cursos fracos (Informática Básica, Educação Financeira, palestras de 1 h)?
- ✅ Grafias: Unnichat/Unichat, EcoS/Ecos; "Certificações AWS" (há uma); datas do re/Start e do Arcade.
- ✅ Contagens de credenciais: uma só conta (`lib/credentials.ts`), sem os itens de carreira; tecnologias com rótulos que dizem o que contam.
- ✅ Prêmio Nota 1000: "desempenho" (home) × "escolhido pela turma" (blog).

## Empresa
- ✅ Topo fala do João, não do negócio do cliente; sem botão de contato no topo da visão Empresa.
- ✅ Visão Empresa: soluções devem vir logo depois do topo (trajetória e jargão depois).
- ❓ "Quanto custa?": faixa de preço, forma de cobrança e custos de terceiros (API do WhatsApp, servidor).
- ✅ Depoimentos: 16 recomendações do LinkedIn (professores, mentor e colegas). ❓ Ainda faltam depoimentos de clientes.
- ✅ Catálogo agrupado por 6 problemas do cliente ("Perco clientes no WhatsApp", "Controlo tudo na planilha"…).
- ✅ Números das páginas de produto pareciam resultados reais → selo "Metas ilustrativas" em destaque.
- ✅ `/negocios` sem botão de contato depois da demo; "Quero isso" não leva o nome do produto ao WhatsApp.
- ❓ Suporte depois da entrega: prazo de ajustes, mensalidade, tempo de resposta.
- ✅ Clínica com textos de outro ramo; contagens de etapas/automações diferentes entre índice e página.
- ✅ "Já fiz algo assim" com prova fraca (escolas/ONGs "estou construindo", WhatsApp com prova do Telegram, administrativo com prova do CRM).
- ✅ Dois "Quanto custa?" com respostas diferentes.

## Dev
- ✅ "Como eu construo": cobrar antes de salvar; Pix é assíncrono (confirmação vem do webhook do PSP);
  webhook sem assinatura nem idempotência; retry sem idempotência; dinheiro em ponto flutuante; escrita dupla
  (fila depois do banco → outbox); teste do desconto descrito como unitário mas passa pelo caso de uso.
- ✅ "CI a cada mudança" sem `.github/workflows` → criar o workflow.
- ✅ "0 servidores" contradiz o Worker; observabilidade desligada.
- ✅ Contagem de ferramentas (7, 10, 12, 17).
- ✅ NF-e: CNPJ começando com 000 mostrado como CPF (ex.: Banco do Brasil).
- ✅ Cron: `replace("7","0")` troca só o primeiro; dia do mês e da semana devem ser OU.
- ✅ PIX: ler também o subcampo 25 (URL do Pix dinâmico) e o campo 01.
- ✅ Worker: teto de 1 MB confia no content-length (chunked passa); criação de caixas sem limite; corte em 64 KB pode partir UTF-8.
- ✅ "CPF de teste sem dono conhecido" é falso → "pode coincidir com um real".
- ✅ Ideias do dev feitas: resposta configurável do webhook, verificador de assinatura HMAC, reenviar evento,
  episódio de idempotência, CI público.

## Pedido do proprietário depois da revisão
- 🔄 Celular perfeito em tudo: menus, projetos, certificados, efeitos, informação.

## O que foi feito nesta rodada (2026-11-29)
- Hero com cargo e empresa, e dois botões por visão (currículo/contato, WhatsApp/soluções, ferramentas/laboratório).
- Visão Recrutador reordenada; "Quero isso" leva o nome do produto para a mensagem do WhatsApp.
- `/negocios`: cada ramo com nomes de status e alerta próprios; botão de contato depois da demo.
- Selo "◐ construindo agora" para soluções cuja prova ainda está em construção.
- Exemplo de arquitetura corrigido (idempotência, assinatura, Pix assíncrono, centavos, outbox).
- GitHub Actions (lint, tipos, testes e build a cada push); logs do Worker ligados.
- Ferramentas: cron (7 = domingo; dia do mês OU da semana), NF-e (CNPJ com 000), PIX dinâmico; Worker com teto
  real de 1 MB, corte UTF-8 seguro e limite de criação.
