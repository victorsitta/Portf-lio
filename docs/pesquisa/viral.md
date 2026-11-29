# Pesquisa: o que viraliza e o que impressiona (2024–2026)

**Data:** 2026-11-28 · Fontes: API Algolia do Hacker News (pontos), API do GitHub (estrelas), artigos citados. O que não foi conferido está marcado como **[não verificado]**.

## 1. O padrão do que viraliza

1. **Explicador interativo de um conceito difícil.** Exemplos: Ciechanowski, com Mechanical Watch (4.298 pts) e Moon (3.128 pts, dez/2024); samwho.dev, com Memory Allocation (1.360 pts) e Big O (691 pts, ago/2025); smudge.ai com rate limiting (390 pts); bbycroft LLM Viz (1.592 pts, repostado em 2025 com 640 pts); howbrowserswork (302 pts, jan/2026).
2. **Truque de URL ou zero atrito.** GitDiagram (222 pts, 19,2 mil estrelas) e Gitingest (185 pts, 16,2 mil estrelas): basta trocar "hub" por outra palavra na URL do GitHub.
3. **Algo pesado rodando 100% no navegador.** PGlite/postgres.new (509 pts), remove-bg com WebGPU (286 pts), Duck-UI (213 pts).
4. **Saída visual que dá vontade de compartilhar.** JSON Crack (576 pts, 44,6 mil estrelas), ray.so, Excalidraw (136 mil estrelas).

**Utilitário isolado não viraliza:**
- Coleções de ferramentas estão saturadas: it-tools tem 41 mil estrelas e CyberChef tem 36 mil. Nos comentários do Prism.Tools no HN apareceu "já existem it-tools, CyberChef, DevToys".
- Testadores de regex e cron: o melhor Show HN desde 2024 teve 27 pts.
- MCP inspector: o oficial tem 11,4 mil estrelas, e clones fizeram 3 pts.
- Gerador de llms.txt fez 28 pts. Em nov/2026 o HN publicou "Llms.txt and MCP didn't move the needle".
- Checador de "AI readiness": a Cloudflare já lançou o isitagentready.
- Contadores de token e calculadoras de custo: saturados.

## 2. Portfólio: o que impressiona e o que é clichê

- **Contratantes querem:** projetos com usuários reais, histórico de commits limpo, foco em problema de negócio, 2 a 3 estudos de caso (problema → decisão → trade-off → resultado), demos ao vivo e código com README que se entende em 60 segundos. Também querem ver o trabalho da própria pessoa e transparência sobre uso de IA ([The New Stack, set/2025](https://thenewstack.io/how-ai-changes-developer-portfolios/)).
- **Bruno Simon (3D/jogo) teve 777 pts em dez/2025.** Recebeu elogios ao acabamento, mas também críticas: carregamento de 1 minuto ou mais, travamentos e "informação escondida atrás do jogo" — **pouco sinal para quem contrata**. → O 3D precisa ficar *por cima* de um conteúdo rápido, nunca na frente dele.
- **O portfólio "Windows XP" teve 1.032 pts** e gerou freelas para o autor, mas dividiu opiniões ("mostra front, não design").
- **Clichês:** barras de skill, clone de tutorial, 3D sem propósito, quebrar no celular.
- **Conclusão:** **a ferramenta útil é o portfólio.** Ela prova capacidade e traz tráfego.

## 3. Top 10 ideias (utilidade × viralidade × vitrine × viável a R$ 0)

| # | Ideia | Por que pode espalhar | Concorrente mais próximo |
|---|---|---|---|
| 1 | **"Sistemas que não caem"**: série de explicadores interativos sobre retries, idempotência, rate limit, filas, outbox e circuit breaker (pt-BR + EN) | É o formato com maior histórico de viralização e prova senioridade em backend | samwho, smudge (temas pontuais) |
| 2 | **LLM Payload Lab**: schema + prompt → compatibilidade com OpenAI/Anthropic/Gemini, tokens e custo, tudo local | Dor diária de quem integra LLM | Jig, tiktokenizer, llm-prices (separados) |
| 3 | **Raio-X de Codebase local**: pasta ou repo → grafo de arquitetura via tree-sitter WASM, sem LLM e sem upload | Mesmo apelo do GitDiagram, mas privado e grátis | GitDiagram, Repomix |
| 4 | **"Antes de colar na IA"**: redator local de segredos e dados pessoais (CPF, chaves, e-mails), com troca reversível | Conversa com devs e com empresas (LGPD) | extensões avulsas [não verificado] |
| 5 | **DevKit Brasil**: Pix visual (TLV, CRC16), CNPJ alfanumérico, boleto, NF-e | TabNews, r/brdev, SEO local | Kobana, 4devs |
| 6 | **SQL Lab com PGlite**: "por que meu índice não é usado?" com EXPLAIN visual | Postgres real no navegador | explain.dalibo |
| 7 | **Replay de sessão de agente** compartilhável, com redação automática | Era dos agentes | claude-replay, agtrace (vários) |
| 8 | **Pipeline encadeável** com URL compartilhável, juntando operações das ideias 2, 4 e 5 | Base do hub de ferramentas | CyberChef |
| 9 | **"Como um agente funciona por dentro"**: loop de tool calling e MCP simulados | IA visual tem histórico forte | bbycroft (focado no modelo, não no agente) |
| 10 | **Linter de segurança para tools MCP** (tool poisoning, prompt injection) | Pouco disputado na web | mcp-scan [não verificado] |

**Evitar como aposta principal:** clone do it-tools, gerador de llms.txt, checador de AI readiness, explicador de regex ou cron, MCP inspector genérico, 3D só pela estética.

## 4. Candidatas a carro-chefe

1. **"Sistemas que não caem"**: motor de viralização recorrente (um post por mês) e prova de senioridade.
2. **LLM Payload Lab**: utilidade diária, o link volta a circular.
3. **Raio-X de Codebase**: o "uau" visual mais forte, com truque de URL.

**Lançamento:** cada peça vira um Show HN, um post no TabNews e uma imagem pronta para compartilhar.
