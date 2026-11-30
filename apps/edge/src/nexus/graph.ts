/**
 * Grafo de estados no estilo LangGraph, em TypeScript puro (sem dependências).
 * Cada nó recebe o estado e devolve só o que mudou; as arestas (fixas ou condicionais)
 * dizem qual é o próximo nó. O caminho percorrido fica em `path`, para testar e depurar.
 */

export const END = "__end__";

export type NodeFn<S> = (state: S) => Partial<S> | Promise<Partial<S>>;
type Edge<S> = (state: S) => string;

export class StateGraph<S extends { path: string[] }> {
  private nodes = new Map<string, NodeFn<S>>();
  private edges = new Map<string, Edge<S>>();
  private entry = "";

  addNode(name: string, fn: NodeFn<S>): this {
    this.nodes.set(name, fn);
    return this;
  }

  addEdge(from: string, to: string): this {
    this.edges.set(from, () => to);
    return this;
  }

  /** O próximo nó depende do estado (ex.: a decisão do roteador). */
  addConditionalEdges(from: string, pick: Edge<S>): this {
    this.edges.set(from, pick);
    return this;
  }

  setEntryPoint(name: string): this {
    this.entry = name;
    return this;
  }

  /** Roda do começo ao END. `maxSteps` impede laço infinito. */
  async run(initial: S, maxSteps = 12): Promise<S> {
    let state = { ...initial, path: [...initial.path] };
    let current = this.entry;
    for (let step = 0; current !== END; step++) {
      if (step >= maxSteps) throw new Error(`grafo passou de ${maxSteps} passos`);
      const fn = this.nodes.get(current);
      if (!fn) throw new Error(`nó desconhecido: ${current}`);
      state = { ...state, ...(await fn(state)), path: [...state.path, current] };
      const next = this.edges.get(current);
      current = next ? next(state) : END;
    }
    return state;
  }
}
