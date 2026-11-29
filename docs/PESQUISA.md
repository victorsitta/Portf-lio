# Pesquisa consolidada e decisões

**Data:** 2026-11-28 · Relatórios completos: [`pesquisa/mercado.md`](pesquisa/mercado.md) · [`pesquisa/viral.md`](pesquisa/viral.md) · [`pesquisa/bibliotecas.md`](pesquisa/bibliotecas.md)

## O que a pesquisa mostrou

| Achado | Implicação |
|---|---|
| Utilitário isolado não viraliza; coleções estão saturadas (it-tools 41K⭐, CyberChef 36K⭐) | Ferramentas trazem utilidade e SEO, mas não são o carro-chefe |
| Explicadores interativos são o formato com maior histórico de viralização (Ciechanowski, samwho, smudge, bbycroft) | **Carro-chefe = série interativa** |
| Sites de formatação vazaram mais de 80 mil segredos colados por usuários | Privacidade tem que ser **provada** ao vivo, não só prometida |
| IT-Tools está abandonado; jwt.io levou reclamações depois do redesign | Espaço para ferramentas mantidas e bem acabadas |
| "gerador de cpf" tem 246K buscas/mês; o líder tem anúncios e é raso; o CNPJ alfanumérico começou em jul/2026; "quase todo gerador de PIX calcula o CRC errado" (segundo um post no TabNews) | **DevKit Brasil** é o melhor SEO local e serve de vitrine |
| O 3D de Bruno Simon foi criticado por quem contrata (lento, esconde informação) | O 3D fica por cima de um conteúdo rápido |
| Contratantes querem cases com problema → decisão → trade-off → resultado, demos ao vivo e código legível | "O site é a prova" está alinhado com isso |
| Ferramentas da era IA rodando localmente a R$ 0 são viáveis (transformers.js) | Fase própria, depois do núcleo |

## Decisões

### 1. Três pilares, um motor

```text
                    ┌──────────────── flow-engine (um motor só) ───────────────┐
                    │                                                          │
   "SISTEMAS QUE NÃO CAEM"          DEMO PARA EMPRESAS              STUDIO (depois)
   série interativa (CTO, devs,     automação passo a passo         canvas para montar
   viralização)                     (empresários)                   fluxos (devs)
```

O mesmo executor de workflows alimenta a série, a demo empresarial e o Studio. Construir uma vez, usar três vezes.

### 2. Carro-chefe: "Sistemas que não caem"

Uma série de explicadores interativos em pt-BR (inglês depois) sobre confiabilidade de backend. Cada episódio tem simulação real e um botão "quebre você mesmo":

| Episódio | Tema | O visitante pode… |
|---|---|---|
| 1 | Retries, backoff e jitter | desligar o jitter e ver a "manada" derrubar o servidor |
| 2 | Idempotência | reenviar o pagamento e ver a cobrança duplicar (ou não) |
| 3 | Rate limiting | comparar token bucket, janela fixa e deslizante |
| 4 | Filas, DLQ e outbox | perder uma mensagem e recuperá-la |
| 5 | Circuit breaker | ver a falha em cascata e o disjuntor abrir |

Prova senioridade em backend, tem formato com histórico de viralização e quase não tem concorrência em pt-BR. Ritmo sugerido: um episódio por mês depois do lançamento.

### 3. Oficina de ferramentas com diferencial provado

- **Privacidade ao vivo:** nas páginas de ferramenta, a CSP bloqueia rede (`connect-src 'none'`), e um selo conta em tempo real as requisições feitas, que devem ficar em **0**.
- **Ctrl+K** para pular entre ferramentas; estado no fragmento `#` da URL, que não vai ao servidor; PWA offline.
- **Pipeline encadeável** (depois): a saída de uma ferramenta vira entrada da próxima, como um CyberChef moderno.
- **DevKit Brasil:** PIX BR Code visual (TLV colorido, CRC correto), CPF/CNPJ com o alfanumérico, boleto e chave NF-e.

### 4. Ferramentas da era IA (locais, R$ 0)

- **"Antes de colar na IA":** redator local de segredos e dados pessoais (chaves, tokens, CPF, e-mails), com troca reversível.
- **LLM Payload Lab:** schema e prompt → compatibilidade com cada provedor, tokens e custo estimado, tudo no navegador.

### 5. Ajustes de stack

- **Astro 7**, React 19.3 (fixado < 19.4 por causa do R3F), Tailwind 4.3, **Biome** no lugar de ESLint + Prettier, Vitest 5.
- Hospedagem em **Cloudflare Workers Static Assets** (recomendado pela Cloudflare no lugar de Pages).
- Evitar: tldraw (licença), Spline (marca d'água), Monaco (peso), Theatre.js (parado).

### 6. O que fica de fora como aposta

Clone do it-tools, gerador de llms.txt, checador de "AI readiness", explicador de regex ou cron, MCP inspector genérico, 3D sem propósito.

### Fica para a expansão

Raio-X de Codebase (tree-sitter WASM), SQL Lab com PGlite, "como um agente funciona por dentro" e replay de sessão de agente.
