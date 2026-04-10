import { useCallback, useEffect, useState } from 'react'

const API = 'http://localhost:3001';

function App() {
  const [view, setView] = useState('imovel');
  const [imoveis, setImoveis] = useState([]); 
  const [imovelForm, setImovelForm] = useState({ id: null, descricao: '', endereco: '', dataCompra: '' });
  const [comodos, setComodos] = useState([]);
  const [comodoForm, setComodoForm] = useState({ id: null, nome: '', imovel_id: '' });

  const fetchImoveis = useCallback(async () => {
    try {
      const res = await fetch(`${API}/imovel`);
      if (!res.ok) throw new Error('Erro no servidor');
      const data = await res.json();
      setImoveis(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Erro ao buscar imóveis:", err);
      setImoveis([]); 
    }
  }, []);

  const fetchComodos = useCallback(async () => {
    try {
      const res = await fetch(`${API}/comodo`);
      if (!res.ok) throw new Error('Erro no servidor');
      const data = await res.json();
      setComodos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Erro ao buscar cômodos:", err);
      setComodos([]);
    }
  }, []);

  useEffect(() => {
    fetchImoveis();
    fetchComodos();
  }, [fetchImoveis, fetchComodos]);

  const saveImovel = async () => {
    if (!imovelForm.dataCompra) {
      alert("Por favor, selecione uma data!");
      return;
    }
    const method = imovelForm.id ? 'PUT' : 'POST';
    const url = imovelForm.id ? `${API}/imovel/${imovelForm.id}` : `${API}/imovel`;

    await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        descricao: imovelForm.descricao,
        endereco: imovelForm.endereco,
        dataCompra: new Date(imovelForm.dataCompra).toISOString()
      })
    });
    setImovelForm({ id: null, descricao: '', endereco: '', dataCompra: '' });
    fetchImoveis();
  };

  const editImovel = (imovel) => {
    setImovelForm({
      id: imovel.id,
      descricao: imovel.descricao,
      endereco: imovel.endereco,
      dataCompra: imovel.dataCompra ? imovel.dataCompra.split('T')[0] : ''
    });
  };

  const deleteImovel = async (id) => {
    if (!confirm('Excluir imóvel?')) return;
    await fetch(`${API}/imovel/${id}`, { method: 'DELETE' });
    fetchImoveis();
  };

  const saveComodo = async () => {
    const method = comodoForm.id ? 'PUT' : 'POST';
    const url = comodoForm.id ? `${API}/comodo/${comodoForm.id}` : `${API}/comodo`;

    await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: comodoForm.nome,
        imovel_id: comodoForm.imovel_id
      })
    });
    setComodoForm({ id: null, nome: '', imovel_id: '' });
    fetchComodos();
  };

  const editComodo = (comodo) => {
    setComodoForm({
      id: comodo.id,
      nome: comodo.nome,
      imovel_id: comodo.imovel_id
    });
  };

  const deleteComodo = async (id) => {
    if (!confirm('Excluir cômodo?')) return;
    await fetch(`${API}/comodo/${id}`, { method: 'DELETE' });
    fetchComodos();
  };

  return (
    <div style={{ padding: '20px', color: 'white', backgroundColor: '#1a1a1a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <nav style={{ marginBottom: '20px' }}>
        <button onClick={() => setView('imovel')}>Imóveis</button>
        <button onClick={() => setView('comodo')} style={{ marginLeft: '10px' }}>Cômodos</button>
      </nav>

      {view === 'imovel' ? (
        <main>
          <h2>{imovelForm.id ? 'Editar Imóvel' : 'Novo Imóvel'}</h2>
          <input placeholder="Descrição" value={imovelForm.descricao} onChange={e => setImovelForm({...imovelForm, descricao: e.target.value})} />
          <input placeholder="Endereço" value={imovelForm.endereco} onChange={e => setImovelForm({...imovelForm, endereco: e.target.value})} />
          <input type="date" value={imovelForm.dataCompra} onChange={e => setImovelForm({...imovelForm, dataCompra: e.target.value})} />
          <button onClick={saveImovel} style={{ backgroundColor: '#4CAF50', color: 'white' }}>Salvar</button>
          {imovelForm.id && <button onClick={() => setImovelForm({ id: null, descricao: '', endereco: '', dataCompra: '' })}>Cancelar</button>}
          
          <ul style={{ marginTop: '20px' }}>
            {imoveis?.map(i => (
              <li key={i.id} style={{ padding: '10px', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between' }}>
                <span>{i.descricao} - {i.endereco}</span>
                <div>
                  <button onClick={() => editImovel(i)} style={{ backgroundColor: '#2196F3', color: 'white', marginRight: '5px' }}>Editar</button>
                  <button onClick={() => deleteImovel(i.id)} style={{ backgroundColor: '#f44336', color: 'white' }}>X</button>
                </div>
              </li>
            ))}
          </ul>
        </main>
      ) : (
        <main>
          <h2>{comodoForm.id ? 'Editar Cômodo' : 'Novo Cômodo'}</h2>
          <input placeholder="Nome" value={comodoForm.nome} onChange={e => setComodoForm({...comodoForm, nome: e.target.value})} />
          <select value={comodoForm.imovel_id} onChange={e => setComodoForm({...comodoForm, imovel_id: e.target.value})}>
            <option value="">Selecione Imóvel</option>
            {imoveis?.map(i => <option key={i.id} value={i.id}>{i.descricao}</option>)}
          </select>
          <button onClick={saveComodo} style={{ backgroundColor: '#4CAF50', color: 'white' }}>Salvar</button>
          {comodoForm.id && <button onClick={() => setComodoForm({ id: null, nome: '', imovel_id: '' })}>Cancelar</button>}
          
          <ul style={{ marginTop: '20px' }}>
            {comodos?.map(c => (
              <li key={c.id} style={{ padding: '10px', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between' }}>
                <span>{c.nome}</span>
                <div>
                  <button onClick={() => editComodo(c)} style={{ backgroundColor: '#2196F3', color: 'white', marginRight: '5px' }}>Editar</button>
                  <button onClick={() => deleteComodo(c.id)} style={{ backgroundColor: '#f44336', color: 'white' }}>X</button>
                </div>
              </li>
            ))}
          </ul>
        </main>
      )}
    </div>
  )
}
export default App;