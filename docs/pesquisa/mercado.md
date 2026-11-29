# Pesquisa de mercado: ferramentas web para desenvolvedores

**Data:** 2026-11-28 · Fonte: pesquisa web (Semrush out/2026, API do GitHub, notícias). Os números são ordem de grandeza; o que não foi possível confirmar está marcado como "não verificado".

## Principais achados

1. **Sites de formatação vazaram segredos.** A watchTowr encontrou mais de 80 mil colagens com credenciais em links salvos do jsonformatter/codebeautify ([helpnetsecurity](https://www.helpnetsecurity.com/2025/11/25/code-formatting-sites-exposing-secrets), [bleepingcomputer](https://www.bleepingcomputer.com/news/security/code-formatters-expose-thousands-of-secrets-from-banks-govt-tech-orgs)).
2. **"Roda no navegador" virou commodity.** Há dezenas de posts do tipo "fiz 100 ferramentas que nunca tocam o servidor". O diferencial é **provar** a privacidade: CSP `connect-src 'none'`, selo de "0 requisições de rede" ao vivo, código aberto e modo offline.
3. **Estrelas no GitHub não trazem tráfego de busca.** O IT-Tools tem 41K⭐ e ~181K visitas/mês, quase tudo de busca pela marca. Os termos genéricos são dominados por sites antigos com uma página por ferramenta.
4. **O IT-Tools está abandonado**, sem release desde out/2024 e com 368 PRs abertos. O CyberChef tem encadeamento, mas interface datada e o input vai na URL.
5. **O redesign do jwt.io (2025) gerou reclamações:** abas confusas, edição do payload removida e dúvida se a decodificação é local ([auth0 community](https://community.auth0.com/t/feedback-mention-that-jwt-decoding-happens-fully-locally/198059)).
6. **Brasil:** o 4devs.com.br teve 2,76M visitas/mês e "gerador de cpf" tem 246K buscas/mês. O site tem anúncios, mistura ferramentas não-dev e não deixa claro onde processa. **A lacuna em pt-BR é de qualidade e de profundidade técnica.**
7. **O CNPJ alfanumérico começou a ser emitido em 31/07/2026** ([Serpro](https://www.serpro.gov.br/menu/noticias/noticias-2026/cnpj-alfanumerico-o-que-muda)). É uma janela de oportunidade.
8. **Erro comum no PIX:** segundo um post no TabNews, "quase todo gerador de BR Code calcula o CRC errado" ([tabnews](https://www.tabnews.com.br/foundryai/o-crc-do-br-code-pix-inclui-o-6304-quase-todo-gerador-na-web-calcula-errado)).

## Demanda (volume mensal de busca, Semrush)

| Termo | Volume |
|---|---|
| json formatter / viewer / beautify | 74K / 22,2K / 9,9K (EUA) |
| diff / diff checker | 60,5K / 27,1K |
| what is a cron job / cron expression | 110K / 49,5K |
| regex / regex tester | 27,1K / 12,1K |
| gerador de cpf / gerador cpf / gerar cpf | 246K / 90,5K / 74K (BR) |
| jwt decode, uuid generator, timestamp converter | não verificado |

## Dores dos desenvolvedores → oportunidade

| Dor | Oportunidade |
|---|---|
| Colar segredos em sites | Privacidade verificável (CSP, selo de rede, código aberto, offline) |
| Anúncios e excesso de ferramentas | Interface limpa, uma URL por ferramenta, carregamento instantâneo |
| Projetos abandonados | Manutenção visível e testes no "ver por dentro" |
| Encadear ferramentas | Pipeline moderno; compartilhar a receita **sem** o dado |
| Offline e atalhos | PWA, command palette (Ctrl+K), teclado |
| Estado compartilhável | Estado no fragmento `#` da URL, que não vai ao servidor |

## 15 ferramentas recomendadas

### Núcleo internacional
1. **Pipeline + command palette** (base do site): ★★★★★ como vitrine
2. **JSON formatter/viewer**: árvore, JSONPath, Web Worker, arquivos grandes
3. **JWT decoder/verifier**: WebCrypto, JWKS opcional, alertas (`alg:none`, exp)
4. **Diff** de texto e **diff semântico** de JSON/YAML
5. **Cron**: Quartz, AWS, K8s e GitHub Actions; próximas execuções por fuso
6. **Conversores** JSON↔YAML↔TOML↔CSV e JSON→TS/Zod
7. **Encode/decode** com autodetecção (porta de entrada de SEO)
8. **Timestamp/epoch** com texto livre e fusos
9. **UUID/ULID/nanoid**, com inspeção do timestamp do UUIDv7
10. **Hash/HMAC** via streaming

Ficaram fora da prioridade: regex tester (o regex101 é imbatível) e imagem de código (saturado).

### Brasil
11. **CPF/CNPJ incluindo o alfanumérico**: massa de teste em lote, semente reproduzível, explicação do dígito verificador
12. **PIX BR Code: decodificar e gerar** com CRC correto, visualização campo a campo e leitura de QR pela câmera. ★★★★★
13. **Boleto:** linha digitável ↔ código de barras, DV módulo 10/11, reinício do fator de vencimento
14. **Chave NF-e:** decodificar os 44 dígitos (UF, data, CNPJ, modelo, série)
15. **Feriados e dias úteis:** D+N com feriados estaduais e municipais; exporta .ics

A consulta de CEP exige rede: deixar como opção explícita.

## Recomendação
Começar pelo núcleo 1–4 e pelo Brasil 11–12. O pipeline e o PIX são as melhores vitrines. Uma URL por ferramenta, com conteúdo em pt-BR e em inglês.
