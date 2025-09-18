import React from 'react';
import { useTarefas } from './TarefasContext';

function Tarefa({ tarefa }) {
  const { alternarTarefa } = useTarefas();

  const handleChange = () => {
    alternarTarefa(tarefa.id);
  };

  return (
    <div className={`tarefa ${tarefa.concluida ? 'tarefa-concluida' : ''}`}>
      <label className="tarefa-label">
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={handleChange}
          className="tarefa-checkbox"
        />
        <span className="tarefa-texto">
          {tarefa.texto}
        </span>
      </label>
    </div>
  );
}

export default Tarefa;