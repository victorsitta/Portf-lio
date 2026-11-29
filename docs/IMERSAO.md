# Imersão — Motion, scroll e 3D

**Versão:** 1.0 — 2026-11-28 · Bibliotecas e licenças a confirmar pela pesquisa (`PESQUISA.md`) e em ADR-005.

> Regra: **cada efeito conta uma parte da história ou explica algo.** Se tirar o efeito e nada se perder, ele não entra.
> O site é imersivo **onde a narrativa pede** e rápido e silencioso **onde o visitante está trabalhando** (ferramentas).

---

## 1. Princípios

1. **Scroll nativo, animação ligada ao scroll.** O visitante sempre controla a rolagem. As animações acompanham a posição (*scrub*): avançam quando você desce e voltam quando sobe. Nunca travamos ou sequestramos o scroll.
2. **Conteúdo primeiro, efeito por cima (progressive enhancement).** Toda página funciona e é legível **sem JavaScript e sem animação**. A camada imersiva é carregada depois.
3. **3D só onde vale o peso.** Uma cena 3D por página, no máximo, carregada depois do conteúdo principal e pausada fora da tela.
4. **Respeito ao visitante.** Com `prefers-reduced-motion`, as animações viram o estado final estático e o 3D vira imagem. Botão "reduzir animações" sempre visível.
5. **Mobile tem composição própria**, não uma versão encolhida do desktop: menos camadas, 3D trocado por vídeo leve ou imagem quando o aparelho for fraco.

---

## 2. Camadas de ferramenta (do mais leve ao mais pesado)

| Nível | Usar para | Tecnologia candidata | Custo no bundle |
|---|---|---|---|
| 0 | revelar texto/imagem ao entrar na tela, barras de progresso | **CSS scroll-driven animations** (`animation-timeline: view()`), com fallback por IntersectionObserver | zero JS |
| 1 | microinterações em ferramentas e componentes React (hover, copiar, abrir painel, layout) | **Motion** (motion.dev) | pequeno, só nas ilhas |
| 2 | sequências narrativas: seção fixa (*pin*) com scrub, timeline horizontal, texto linha a linha, desenho de SVG | **GSAP + ScrollTrigger + SplitText** (licença a confirmar) | médio, só na home e em páginas narrativas |
| 3 | rolagem suave com inércia nas páginas narrativas | **Lenis** (opcional, desligado nas ferramentas, no reduced-motion e se atrapalhar acessibilidade) | pequeno |
| 4 | cenas 3D | **Three.js via React Three Fiber + drei** (lazy) | grande, carregado sob demanda |
| — | transições entre páginas (o card de ferramenta "vira" a página da ferramenta) | **View Transitions API** (nativa, suportada pelo Astro) | zero JS extra |

Regra de escolha: **sempre o nível mais baixo que resolve.**

---

## 3. Onde cada efeito encaixa

### 3.1 Home — "da forma ao sistema"

| Seção | Efeito | Nível | Por que faz sentido |
|---|---|---|---|
| **Hero** | **Sistema vivo:** um grafo de nós e conexões em que mensagens percorrem o fluxo (o mesmo motor da demo e da série). Interativo: passar o mouse destaca o caminho, e às vezes uma mensagem falha e é reprocessada. | 1 (canvas/SVG leve) | Em 3 segundos diz "essa pessoa constrói sistemas", sem metáfora que precise de explicação. Fallback: grafo estático. |
| **01 Origem** | **A revelação:** ao rolar, os nós do grafo da capa se reorganizam e formam o contorno de um vaso de concreto; então aparece o texto "Tudo começou com uma forma." linha a linha. Fotos reais, quando houver, entram em camadas com profundidade leve. | 4 ou 2 + 0 | A origem é descoberta *depois* de ver o resultado, então a metáfora emociona em vez de confundir. |
| **02 Do molde ao sistema** | **Timeline horizontal com scrub:** você desce e a linha do tempo anda para o lado, de 2018 até hoje, com marcos (forma → e-commerce → código → cloud/IA). | 2 | Mostra trajetória como movimento, não como lista. |
| **03 Engenharia** | Diagramas conceituais **se desenham** conforme o scroll (linhas de SVG traçadas, nós acendendo em sequência). | 2 | Explica integração e automação sem jargão nem print de empresa. |
| **04 Na bancada** | Sem efeito de scroll: a ferramenta aparece pronta para usar. O "Ver por dentro" **vira a peça em 3D** (flip com CSS). | 1 | Ferramenta é trabalho, não espetáculo; o flip é o momento "uau" útil. |
| **05 Sistemas que não caem** | Mini-simulação: 100 clientes refazem a requisição ao mesmo tempo e o servidor cai; o visitante liga o jitter e o servidor sobrevive. Partículas em canvas 2D. | 1 | Prévia do carro-chefe; prova backend em 10 segundos. |
| **06 Para empresas** | **A automação anda com o scroll:** uma mensagem sai do formulário e percorre validação, fila e WhatsApp simulado conforme você desce. Botão "rodar de verdade" executa o motor real. | 2 + 1 | O empresário *vê* o processo; o scrub controla o ritmo da explicação. |
| **06 Credenciais** | Entrada em cascata discreta. | 0 | Informação objetiva, sem distração. |
| **07 Números reais** | Contadores sobem ao entrar na tela (só números do build). | 0/1 | Movimento chama atenção para dados verificáveis. |
| **08 Contato** | Calmo, quase sem animação. | 0 | Respiro final. |

> Decisão de 2026-11-28: o vaso saiu da capa. Sem contexto, ele confundia ("é um site de cerâmica?"). A capa mostra o sistema, e o vaso aparece na Origem como revelação.

### 3.2 Outras páginas

| Página | Experiência criativa | Nível |
|---|---|---|
| `/about` | **Ensaio interativo:** leitura longa editorial em que figuras se atualizam conforme o parágrafo em foco (estilo *scrollytelling*). | 0 + 2 |
| `/products/menino-do-vaso` | **Vaso 3D gerado por código** (geometria de torno a partir de um perfil). O visitante gira o vaso e vê os modelos. Se houver fotos, alternam com o 3D. | 4 |
| `/platform` | **Arquitetura em vista explodida:** ao rolar, as camadas do próprio site se separam em 3D isométrico (apps → casos de uso → domínio → adaptadores), cada uma clicável para ver o código e os testes. | 2 (SVG/CSS 3D) |
| `/solutions` | Cada problema (vendas, atendimento, integração) tem um mini-fluxo que se monta com o scroll. | 2 |
| `/experience/:slug` | Diagramas conceituais desenhados no scroll; o texto domina. | 0 + 2 |
| `/tools`, `/tools/:slug` | **Sem animação de scroll.** Só microinterações (feedback de copiar, erro, sucesso) e transição de página com View Transitions. | 1 |
| `/studio` | Interface de trabalho: animações apenas de feedback (conectar nós, executar). | 1 |
| `404` | Um vaso "quebrado" cujos cacos se reorganizam ao mover o mouse, com link de volta. | 4 leve |

### 3.3 Ideia criativa extra (a avaliar com a pesquisa)

**"Molde": desenhe um perfil e gere seu vaso 3D.** O visitante desenha a curva lateral e o site gera o vaso 3D na hora, com opção de exportar o modelo. Liga a origem do João a uma brincadeira compartilhável. Entra só se a pesquisa indicar potencial e não atrasar o essencial.

---

## 4. Orçamento de performance

| Item | Meta |
|---|---|
| JS inicial da home (sem 3D) | ≤ 100 KB comprimido (medido por size-limit no CI) |
| 3D | carrega **depois** do LCP, só se o aparelho suportar (WebGL/WebGPU, memória, sem `saveData`) |
| Cena 3D | pausa fora da viewport; DPR limitado; ≤ 1 cena ativa por página |
| LCP / INP / CLS | ≤ 2,5 s / ≤ 200 ms / ≤ 0,1 (mobile e desktop) |
| Ferramentas | nenhuma biblioteca de animação narrativa carregada |
| Fontes | subset + `font-display: swap` |

Se um efeito estourar o orçamento, ele é simplificado ou cortado.

---

## 5. Acessibilidade e fallbacks

- `prefers-reduced-motion`: scrub vira estado final; 3D vira imagem; Lenis desligado.
- Botão global "Reduzir animações", com preferência salva no navegador.
- Sem WebGL: imagem estática equivalente, com texto alternativo descrevendo a cena.
- Nada essencial existe só dentro da animação: todo texto está no HTML.
- Foco de teclado nunca fica preso numa seção fixa; o conteúdo animado é anunciado corretamente a leitores de tela.
- Sem som automático; sem flashes acima de 3 por segundo.

---

## 6. Onde mora no código (ver `ARQUITETURA.md`)

```text
packages/ui/src/motion/          # tokens de motion (durações, curvas), hooks (useReducedMotion), primitivas
apps/web/src/features/immersive/
  scenes/hero-forma-sistema/     # cena 3D do hero (ilha lazy)
  scenes/vaso-torno/             # vaso gerado por geometria de torno
  narrative/                     # timelines GSAP por seção (pin, scrub, split text)
  capability.ts                  # detecta suporte (WebGL, memória, reduced-motion) → escolhe camada
```

As cenas são ilhas independentes: se uma falhar, a página continua. Toda cena tem fallback declarado e é testada em E2E com animação ligada e desligada.
