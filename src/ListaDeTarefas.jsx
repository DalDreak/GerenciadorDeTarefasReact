import React from 'react';
import { useTarefas } from './TarefasContext';
import Tarefa from './Tarefa';

const ListaDeTarefas = () => {
  const { tarefasFiltradas, estado, definirFiltro } = useTarefas();

  return (
    <div className="lista-tarefas">
      {/* Botões de filtragem */}
      <div className="filtros">
        <button 
          className={estado.filtro === 'todas' ? 'filtro-ativo' : 'filtro'}
          onClick={() => definirFiltro('todas')}
        >
          Todas ({estado.tarefas.length})
        </button>
        <button 
          className={estado.filtro === 'pendentes' ? 'filtro-ativo' : 'filtro'}
          onClick={() => definirFiltro('pendentes')}
        >
          Pendentes ({estado.tarefas.filter(t => !t.concluida).length})
        </button>
        <button 
          className={estado.filtro === 'concluidas' ? 'filtro-ativo' : 'filtro'}
          onClick={() => definirFiltro('concluidas')}
        >
          Concluídas ({estado.tarefas.filter(t => t.concluida).length})
        </button>
      </div>

      {/* Lista de tarefas */}
      <div className="tarefas">
        {tarefasFiltradas.length === 0 ? (
          <p className="sem-tarefas">
            {estado.filtro === 'todas' 
              ? 'Nenhuma tarefa adicionada ainda.' 
              : `Nenhuma tarefa ${estado.filtro === 'concluidas' ? 'concluída' : 'pendente'}.`
            }
          </p>
        ) : (
          tarefasFiltradas.map(tarefa => (
            <Tarefa key={tarefa.id} tarefa={tarefa} />
          ))
        )}
      </div>
    </div>
  );
};

export default ListaDeTarefas;