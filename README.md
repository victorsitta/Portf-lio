<div align="center">

# Beyond Code

**Meu portfólio. Em vez de dizer que sei fazer, ele mostra funcionando.**

Projetos com telas e vídeo, ferramentas que rodam no navegador,<br>
simulações de engenharia e um agente de IA que responde sobre o meu trabalho.

[**Abrir o site**](https://portif-lio.joaositta28.workers.dev) · [Projetos](https://portif-lio.joaositta28.workers.dev/projetos) · [Currículo](https://portif-lio.joaositta28.workers.dev/resumo) · [Rodar no computador](#rodar-no-computador)

[![CI](https://github.com/victorsitta/Portf-lio/actions/workflows/ci.yml/badge.svg)](https://github.com/victorsitta/Portf-lio/actions/workflows/ci.yml)
![Astro](https://img.shields.io/badge/Astro_7-4c1d95?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4c1d95?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-4c1d95?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-4c1d95?logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-4c1d95?logo=gsap&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-4c1d95?logo=cloudflareworkers&logoColor=white)

<a href="https://portif-lio.joaositta28.workers.dev"><img src="docs/readme/capa.webp" width="900" alt="Página inicial, com o nome, o cargo e uma esfera 3D de tecnologias"></a>

</div>

## Um site, quatro leituras

Quem contrata, quem tem empresa e quem programa procuram coisas diferentes. Por isso o site pergunta quem está chegando e reorganiza a página inicial.

<img src="docs/readme/escolha.webp" alt="Tela de escolha: recrutador, empresa, dev ou ver tudo">

## As telas

<table>
  <tr>
    <td width="50%"><a href="https://portif-lio.joaositta28.workers.dev/projetos/agromonitor"><img src="docs/readme/projeto.webp" alt="Página do projeto AgroMonitor"></a><br><b>Projetos.</b> Telas e vídeo primeiro; depois decisões, limites e código.</td>
    <td width="50%"><a href="https://portif-lio.joaositta28.workers.dev/projetos/agromonitor"><img src="docs/readme/nexus.webp" alt="Nexus respondendo o que é o AgroMonitor"></a><br><b>Nexus.</b> O agente que responde sobre mim e os projetos, com link.</td>
  </tr>
  <tr>
    <td><a href="https://portif-lio.joaositta28.workers.dev/laboratorio"><img src="docs/readme/laboratorio.webp" alt="Simulação de circuit breaker"></a><br><b>Laboratório.</b> Sete problemas de engenharia para mexer e entender.</td>
    <td><a href="https://portif-lio.joaositta28.workers.dev/ferramentas"><img src="docs/readme/ferramentas.webp" alt="Ferramentas de JSON, JWT, UUID e outras"></a><br><b>Ferramentas.</b> JSON, JWT, UUID, PIX, cliente HTTP e testador de webhook.</td>
  </tr>
  <tr>
    <td><a href="https://portif-lio.joaositta28.workers.dev/solucoes"><img src="docs/readme/solucoes.webp" alt="Página de soluções para empresas"></a><br><b>Soluções.</b> O que construo para empresas, com a prova do que já fiz.</td>
    <td><a href="https://portif-lio.joaositta28.workers.dev/certificacoes"><img src="docs/readme/certificacoes.webp" alt="Página de formação e certificações"></a><br><b>Certificações.</b> Formação, selos e link de verificação.</td>
  </tr>
</table>

<p align="center">
  <img src="docs/readme/celular-inicio.webp" width="230" alt="Página inicial no celular">
  &nbsp;&nbsp;
  <img src="docs/readme/celular-projeto.webp" width="230" alt="Página de projeto no celular">
</p>

## Como o Nexus funciona

```mermaid
flowchart LR
  P([Pergunta]) --> G[Proteger<br>dado pessoal<br>é recusado]
  G --> B[Pesquisar<br>modelo pequeno<br>com ferramentas]
  B --> R[Responder<br>modelo maior]
  B --> N[Abrir uma página]
  B -. a IA falhou .-> L[Agente local<br>no navegador]
```

- **Dois modelos.** O pequeno busca no conteúdo do site; o maior só escreve, com o que foi encontrado.
- **Grafo próprio.** O estilo é o do LangGraph, em TypeScript e sem dependência.
- **Sempre responde.** Sem IA, um agente local procura no mesmo conteúdo.
- **Uso limitado.** Há teto por pessoa e por dia, e a chave fica só no servidor.

## Por dentro

```mermaid
flowchart LR
  Y[Conteúdo<br>em YAML] --> Z[Validação<br>com Zod] --> A[Build do Astro] --> S[Páginas estáticas]
  S --> W[Cloudflare]
  W --> V([Visitante])
  V -->|"/api/nexus"| X[Worker]
  V -->|"/h/..."| X
  X --> D[(Durable Objects)]
```

| Decisão | Por quê |
| --- | --- |
| Páginas estáticas | Abrem rápido e quase não gastam servidor |
| Conteúdo separado do código | Um campo faltando quebra o build, não o site no ar |
| Um Durable Object por webhook | Cada endereço é isolado e se apaga em 24 horas |
| Opção "Reduzir movimento" | Quem não quer animação vê o mesmo conteúdo |

A cada envio, o [CI](.github/workflows/ci.yml) confere formatação, tipos, 257 testes e o build.

## Rodar no computador

Precisa do Node 22.23.4 ou mais novo e do pnpm 11.

```sh
git clone https://github.com/victorsitta/Portf-lio.git
cd Portf-lio
pnpm install
pnpm dev
```

O site abre em `http://localhost:4321`. O Nexus funciona sem chave, no modo local.

| Comando | O que faz |
| --- | --- |
| `pnpm check` | Formatação e tipos |
| `pnpm test` | Testes |
| `pnpm build` | Gera o site em `apps/web/dist` |

<details>
<summary><b>Pastas</b></summary>

```text
apps/web/            site em Astro
  src/pages/         rotas
  src/content/       textos em YAML e Markdown
  src/features/      portfólio, Nexus, laboratório, ferramentas, animações
apps/edge/           Worker: Nexus e testador de webhook
docs/                arquitetura, especificação do Nexus e plano
```

</details>

Para ir mais fundo: [arquitetura](docs/ARQUITETURA.md) · [especificação do Nexus](docs/NEXUS-ESPEC.md) · [mudanças](CHANGELOG.md)

---

<p align="center">
  Feito por <a href="https://github.com/victorsitta">João Victor Sitta</a> · Código sob licença <a href="LICENSE">MIT</a> · <a href="https://portif-lio.joaositta28.workers.dev/#contato">Fale comigo</a>
</p>
