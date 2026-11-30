# Critérios de aceite do plano de refatoração — resposta

Checklist da seção 16 de `referencia/plano-refatoracao-2026-11-30.md`, respondida item a item em
2026-11-30, com a evidência de cada resposta. Onde eu não tenho como provar, está escrito que não tenho.

| # | Critério | Situação |
|---|---|---|
| 1 | Em poucos segundos identifica profissão, especialidade, experiência e contato | ✅ com ressalva |
| 2 | Recrutador acha currículo e experiência sem passar pelo laboratório ou catálogo | ✅ |
| 3 | Sênior entende contribuição, decisões, resultados e limites de dois cases | ✅ |
| 4 | Empresário acha serviços, benefícios e caminho para proposta | ✅ |
| 5 | Projetos e competências com evidência; nada inventado | ✅ com pendências |
| 6 | Ferramentas acessíveis; links antigos funcionam | ✅ |
| 7 | Sem controle enganoso, link quebrado ou conteúdo essencial em carrossel | ✅ |
| 8 | Build, lint, typecheck e testes passam | ✅ |
| 9 | Layout validado nos tamanhos; teclado e estados de erro | ✅ |
| 10 | Nenhum segredo, dado interno ou código proprietário divulgado | ✅ |

## 1. Identificação em poucos segundos — ✅ com ressalva

O topo mostra retrato, nome, "Desenvolvedor Full Stack · São Carlos, SP", onde ele está hoje
(Entende.ai, Draiven e Menino do Vaso, com link para cada case), duas ações e as credenciais.
**Ressalva:** "poucos segundos" é julgamento de gente. Eu posso afirmar o que está na tela e a
ordem; não posso afirmar quanto tempo alguém leva.

## 2. Caminho do recrutador — ✅

Visão Recrutador: topo → resumo → por que me contratar → experiência → projetos → onde usei →
competências → formação → trajetória → origem → como construo → contato. Nenhuma ferramenta ou
catálogo no caminho (guias e IA na AWS saíram dessa visão em 2026-11-30). O currículo em PDF aparece
no topo, no "Essencial de relance", no contato, no menu e no Nexus.

## 3. Dois cases com profundidade — ✅

Entende.ai e Draiven têm o padrão de 10 pontos: problema, a minha parte separada da parte do time,
caminho da informação, decisões **com o que cada uma custa**, dificuldades, resultado com a fonte
declarada, limites e evidências. Nanomed e Menino do Vaso também. Os seis projetos em destaque têm
"Contexto, decisões e limites" e o estado real (produção, protótipo ou estudo).

## 4. Caminho do empresário — ✅

Visão Empresa: topo → soluções (5 frentes, cada uma com o benefício) → como trabalhamos → **preço e
suporte** → experiência (a prova) → IA → guias → trajetória → contato. A seção de preço e suporte,
criada em 2026-11-30, responde como o valor é fechado, o que entra, o que o cliente paga direto ao
fornecedor e o que acontece depois da entrega. Faltam três definições do proprietário (período de
acompanhamento, plano de suporte mensal e se quer mostrar faixa de preço).

## 5. Evidência e nada inventado — ✅ com pendências

- Destaque de projeto virou sinônimo de prova: só os seis com página própria e tela real.
- Toda tecnologia em "onde usei" vem das stacks das experiências e dos projetos, não de lista escrita
  à mão. O Docker entrou nas três stacks onde ele realmente usa (2026-11-30).
- Resultado só aparece com a fonte do lado ("informado pelo proprietário; medida interna da empresa,
  sem auditoria pública").
- **Pendências do proprietário:** tamanho do time e janela do "20% → 100%", modelo de trabalho,
  depoimentos de clientes e nomes de quem recomendou.

## 6 e 7. Links, controles e conteúdo escondido — ✅

- `pnpm --filter @beyond/web links`: **9.544 links internos em 83 páginas, nenhum quebrado.**
- `pnpm --filter @beyond/web auditoria`: 12 páginas varridas clicando em cada controle —
  **nenhum controle mudo** (as duas exceções de /ferramentas estão explicadas no relatório) — e os
  cinco fluxos críticos passando.
- Nada essencial em carrossel: o trilho de projetos saiu da home, e a faixa de recomendações (que
  nem rolava: ver CHANGELOG) hoje anda e apaga as setas nas pontas.

## 8. Build, lint, tipos e testes — ✅

`npx biome check .` (3 avisos antigos de `!important`), `pnpm check` 0 erros, `pnpm test`
178 no site + 40 no Worker, `pnpm build` 83 páginas.

## 9. Tamanhos, teclado e erro — ✅

- **Acessibilidade automática:** axe-core (WCAG 2.2 AA) em 11 páginas, **0 violações**, incluindo
  contraste e alvo de toque.
- **Teclado, medido com Tab de verdade** (2026-11-30, pelo protocolo do navegador, até 70 paradas por
  página): em Home, Ferramentas, Soluções e Case · Entende.ai, **toda parada tem indicador de foco
  visível**, ninguém usa `tabindex` positivo, a primeira parada é "Pular para o conteúdo" e o foco
  chega ao conteúdo. Os campos das ferramentas marcam o foco mudando a borda — e ganharam um anel
  (`focus-visible:ring-2`) para não depender de 1px de borda.
- **Estados de erro, medidos:** JSON com vírgula sobrando ("Linha 1, coluna 9 · vírgula sobrando antes
  de }"), Base64 que não é base64 ("Não decodificou · tem caracteres que não existem em Base64"),
  JWT truncado, PIX com código inválido e CNPJ com dígito errado. Os cinco respondem com mensagem,
  nenhum fica em silêncio nem quebra.
- **Tamanhos, conferidos à mão:** 1440×900, 1440×760 e 375×812 nas quatro visões, nas páginas de case,
  projeto, soluções e no painel do Nexus.
- **O que continua fora:** leitor de tela de verdade (NVDA/VoiceOver). Automação não substitui isso, e
  eu não vou afirmar o que não testei.

Os dois testes rodam em `pnpm --filter @beyond/web auditoria`, junto do resto.

## 10. Confidencialidade — ✅

Nenhuma tela, código, cliente ou dado interno das empresas. O que o site diz sobre o assistente da
Entende.ai é só o aprovado: que ele criou e que é um dos principais produtos — sem entrar em como
funciona (decisão do proprietário em 2026-11-30, registrada em `PEDIDOS.md`). Os cases dizem na
própria página o que não mostram e por quê. O currículo não tem telefone, e-mail nem endereço.
