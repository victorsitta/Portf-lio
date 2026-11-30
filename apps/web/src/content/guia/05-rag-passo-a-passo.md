---
order: 5
title: "RAG passo a passo: a IA que responde com os seus documentos"
summary: Cortar, indexar, buscar e responder citando a fonte. E o que fazer quando a resposta não está nos documentos.
audience: [d, r, e]
tags: [ia, rag, busca]
refs:
  - { label: "LangChain: RAG", url: "https://docs.langchain.com/" }
  - { label: "OWASP Top 10 para LLM", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" }
status: draft
---

**RAG** é buscar os trechos certos antes de o modelo responder. Em vez de confiar na memória do modelo, você entrega a ele o que está nos seus documentos.

## Os quatro passos

1. **Cortar:** dividir os documentos em pedaços pequenos (um parágrafo, uma seção), sem quebrar frases.
2. **Indexar:** guardar cada pedaço de um jeito fácil de buscar. Pode ser por **embeddings** (vetores, busca por significado) ou por **palavras** (BM25, busca por termos).
3. **Buscar:** para cada pergunta, pegar os pedaços mais parecidos.
4. **Responder:** mandar pergunta + pedaços ao modelo, pedindo para usar só o que veio e citar a fonte.

## Vetor ou palavra?

- **Embeddings** acham sinônimos e paráfrases, mas precisam de um banco vetorial e de um modelo de embeddings.
- **BM25** é simples, barato e roda em qualquer lugar. Funciona muito bem em bases pequenas e bem escritas.
- Em produção, o melhor costuma ser **os dois juntos** (busca híbrida).

O Nexus usa BM25 com sinônimos e correção de digitação, porque a base (este site) é pequena e roda sem banco.

## O detalhe que mais importa

Ensinar o sistema a dizer **"não encontrei"**. Resposta inventada com cara de certa é pior do que nenhuma.
