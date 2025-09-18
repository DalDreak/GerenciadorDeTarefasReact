import React, { useState } from 'react';
import { TarefasProvider, useTarefas } from './TarefasContext';
import ListaDeTarefas from './ListaDeTarefas';
import './App.css';

function AppContent() {
  const { adicionarTarefa } = useTarefas();
  const [novoTexto, setNovoTexto] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (novoTexto.trim()) {
      adicionarTarefa(novoTexto);
      setNovoTexto('');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Gerenciador de Tarefas</h1>
        
        <form onSubmit={handleSubmit} className="form-adicionar">
          <input
            type="text"
            value={novoTexto}
            onChange={(e) => setNovoTexto(e.target.value)}
            placeholder="Digite uma nova tarefa..."
            className="input-tarefa"
          />
          <button type="submit" className="btn-adicionar">
            Adicionar Tarefa
          </button>
        </form>
        
        <ListaDeTarefas />
      </header>
    </div>
  );
}

function App() {
  return (
    <TarefasProvider>
      <AppContent />
    </TarefasProvider>
  );
}

export default App;
