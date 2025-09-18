import React, { createContext, useContext, useReducer } from 'react';

const estadoInicial = {
  tarefas: [],
  filtro: 'todas'
};

function tarefasReducer(estado, acao) {
  switch (acao.type) {
    case 'ADICIONAR_TAREFA':
      const novaTarefa = {
        id: Date.now(),
        texto: acao.payload,
        concluida: false
      };
      return {
        ...estado,
        tarefas: [...estado.tarefas, novaTarefa]
      };
    
    case 'ALTERNAR_TAREFA':
      return {
        ...estado,
        tarefas: estado.tarefas.map(tarefa =>
          tarefa.id === acao.payload
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        )
      };
    
    case 'DEFINIR_FILTRO':
      return {
        ...estado,
        filtro: acao.payload
      };
    
    default:
      return estado;
  }
}

const TarefasContext = createContext(undefined);

export function TarefasProvider({ children }) {
  const [estado, dispatch] = useReducer(tarefasReducer, estadoInicial);

  const adicionarTarefa = (texto) => {
    if (texto.trim()) {
      dispatch({ type: 'ADICIONAR_TAREFA', payload: texto.trim() });
    }
  };

  const alternarTarefa = (id) => {
    dispatch({ type: 'ALTERNAR_TAREFA', payload: id });
  };

  const definirFiltro = (filtro) => {
    dispatch({ type: 'DEFINIR_FILTRO', payload: filtro });
  };

  const tarefasFiltradas = estado.tarefas.filter(tarefa => {
    switch (estado.filtro) {
      case 'concluidas':
        return tarefa.concluida;
      case 'pendentes':
        return !tarefa.concluida;
      default:
        return true;
    }
  });

  const valor = {
    estado,
    adicionarTarefa,
    alternarTarefa,
    definirFiltro,
    tarefasFiltradas
  };

  return (
    <TarefasContext.Provider value={valor}>
      {children}
    </TarefasContext.Provider>
  );
}

export function useTarefas() {
  const contexto = useContext(TarefasContext);
  if (contexto === undefined) {
    throw new Error('useTarefas deve ser usado dentro de um TarefasProvider');
  }
  return contexto;
}