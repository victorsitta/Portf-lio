# Auditoria — 2026-11-29

Feita só no site local (`http://localhost:4321`), no painel interno, nesta máquina.

## Como foi feita
- Rastreio de todas as páginas internas a partir da home (65 páginas) e teste de cada link, PDF e âncora `/#secao`.
- Cada página carregada com largura de celular (375 px) para achar conteúdo vazando para o lado.
- Navegação com rolagem nas páginas principais procurando erros de JavaScript.
- Revisão da divisão entre as visões (Tudo, Recrutador, Empresa, Dev).

## Encontrado e corrigido
| Problema | Onde | Correção |
|---|---|---|
| Home rolava 386 px para o lado no celular | palavra gigante de fundo de "Como eu construo" | `overflow-x: clip` na seção e em `html, body` (não quebra o sticky) |
| Link "← Voltar" para seção que não existe mais | `/products/menino-do-vaso`, `/products/ong-fenix` | volta para `/projetos` |
| Travessão solto "— Laboratório" | `/ferramentas` | laboratório em modo `standalone` |
| Trajetória soltava antes das 7 peças | home em coluna flex | `pinSpacing: true` |
| "Como eu construo" quebrava no celular | desenho escondido | checagem de `offsetParent` |
| Faixa de credenciais 7× rápida | herdava o acelerador do letreiro | animação própria |

Resultado depois: 0 links quebrados, 0 páginas vazando no celular, 0 erros de JavaScript nas páginas visitadas.

## Divisão por visão (como está)
| Visão | Ordem na home |
|---|---|
| Tudo | capa · origem · letreiro · resumo · trajetória · experiência · projetos · empresas · formação · como eu construo · IA na AWS · competências · bancada · laboratório · contato |
| Recrutador | capa · origem · resumo · por que me contratar · trajetória · experiência · projetos · como eu construo · formação · IA na AWS (credenciais) · competências · laboratório · contato |
| Empresa | capa · soluções · como trabalhamos · IA na AWS (para empresas) · cases · trajetória · contato |
| Dev | capa · bancada · projetos · por dentro do site · como eu construo · laboratório · IA na AWS (qual serviço) · competências · experiência · contato |

Avaliação: cada visão tem começo forte para o seu público e não mostra o que não interessa (ex.: Dev não vê catálogo; Empresa não vê código). O Nexus segue a mesma ordem.

## Ainda depende do proprietário
- Logos das empresas, retrato, capa do livro da Alura, lista de ferramentas da Entende.ai, canal de contato.
- Detalhes da história do Menino do Vaso (fabricação, feiras, garagem, entregas, loja virtual) para contar sem inventar.
- Revisão de todos os textos (rascunho).
