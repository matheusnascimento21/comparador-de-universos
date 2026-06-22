import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { RingLoader } from 'react-spinners';
import { FaSearch, FaCode, FaUser, FaGlobe, FaTv } from 'react-icons/fa';

export default function Dashboard() {
    const [dados, setDados] = useState([]);
    const [abaAtiva, setAbaAtiva] = useState('character'); // character, location, ou episode
    const [busca, setBusca] = useState('');
    const [loading, setLoading] = useState(true);
    const { setLogAtividade } = useAuth();

    useEffect(() => {
        setLogAtividade({ acao: `Visualizou a aba: ${abaAtiva} no Guia`, horario: new Date() });
    }, [abaAtiva]);

    useEffect(() => {
        setLoading(true);
        fetch(`https://rickandmortyapi.com/api/${abaAtiva}`)
            .then(res => res.json())
            .then(data => {
                setDados(data.results || []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [abaAtiva]);

    const dispararBuscaLog = (e) => {
        setBusca(e.target.value);
        if (e.target.value.trim() !== '') {
            setLogAtividade({ acao: `Fez uma busca na aba ${abaAtiva} por: "${e.target.value}"`, horario: new Date() });
        }
    };

    const filtrados = dados.filter(item =>
        (item.name || '').toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div style={{ backgroundColor: '#202329', color: 'white', minHeight: '100vh', fontFamily: 'sans-serif' }}>
            <Navbar />

            <div style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 20px' }}>
                <h2 style={{ color: '#00ff97' }}>Guia Interdimensional do Multiverso</h2>

                {/* Abas */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <button
                        onClick={() => { setAbaAtiva('character'); setBusca(''); }}
                        style={{
                            padding: '10px 15px', backgroundColor: abaAtiva === 'character' ? '#00ff97' : '#3c3e44',
                            color: abaAtiva === 'character' ? '#202329' : 'white', border: 'none', borderRadius: '5px',
                            fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'
                        }}
                    >
                        <FaUser /> Personagens
                    </button>
                    <button
                        onClick={() => { setAbaAtiva('location'); setBusca(''); }}
                        style={{
                            padding: '10px 15px', backgroundColor: abaAtiva === 'location' ? '#00ff97' : '#3c3e44',
                            color: abaAtiva === 'location' ? '#202329' : 'white', border: 'none', borderRadius: '5px',
                            fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'
                        }}
                    >
                        <FaGlobe /> Universos/Locais
                    </button>
                    <button
                        onClick={() => { setAbaAtiva('episode'); setBusca(''); }}
                        style={{
                            padding: '10px 15px', backgroundColor: abaAtiva === 'episode' ? '#00ff97' : '#3c3e44',
                            color: abaAtiva === 'episode' ? '#202329' : 'white', border: 'none', borderRadius: '5px',
                            fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'
                        }}
                    >
                        <FaTv /> Episódios
                    </button>
                </div>

                {/* Busca */}
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#3c3e44', padding: '10px', borderRadius: '5px', marginBottom: '20px' }}>
                    <FaSearch style={{ marginRight: '10px', color: '#00ff97' }} />
                    <input
                        type="text"
                        placeholder={`Filtrar na aba ${abaAtiva}...`}
                        value={busca}
                        onChange={dispararBuscaLog}
                        style={{ backgroundColor: 'transparent', border: 'none', color: 'white', width: '100%', fontSize: '16px', outline: 'none' }}
                    />
                </div>

                {/* Lista */}
                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
                        <RingLoader color="#00ff97" />
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                        {filtrados.map(item => (
                            <div key={item.id} style={{ backgroundColor: '#3c3e44', borderRadius: '8px', overflow: 'hidden', border: '1px solid #555', display: 'flex', flexDirection: 'column' }}>

                                {item.image && <img src={item.image} alt={item.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />}

                                <div style={{ padding: '15px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ margin: '0 0 10px 0', color: '#00ff97' }}>{item.name}</h3>

                                        {abaAtiva === 'character' && (
                                            <>
                                                <p style={{ margin: '5px 0' }}><strong>Status:</strong> {item.status} - {item.species}</p>
                                                <p style={{ margin: '5px 0', fontSize: '14px', color: '#9e9e9e' }}>Aparece em: {item.episode?.length || 0} episódio(s)</p>
                                            </>
                                        )}
                                        {abaAtiva === 'location' && (
                                            <>
                                                <p style={{ margin: '5px 0' }}><strong>Tipo:</strong> {item.type || 'Desconhecido'}</p>
                                                <p style={{ margin: '5px 0' }}><strong>Dimensão:</strong> {item.dimension || 'N/A'}</p>
                                                <p style={{ margin: '5px 0', fontSize: '14px', color: '#9e9e9e' }}>Residentes indexados: {item.residents?.length || 0}</p>
                                            </>
                                        )}
                                        {abaAtiva === 'episode' && (
                                            <>
                                                <p style={{ margin: '5px 0' }}><strong>Lançamento:</strong> {item.air_date}</p>
                                                <p style={{ margin: '5px 0' }}><strong>Código:</strong> {item.episode}</p>
                                                <p style={{ margin: '5px 0', fontSize: '14px', color: '#9e9e9e' }}>Personagens envolvidos: {item.characters?.length || 0}</p>
                                            </>
                                        )}
                                    </div>

                                    {/* EXIBIÇÃO DINÂMICA DO JSON: Mapeia perfeitamente os episódios/planetas correspondentes */}
                                    <div style={{ marginTop: '15px', backgroundColor: '#202329', padding: '10px', borderRadius: '5px', fontSize: '11px' }}>
                    <span style={{ color: '#00ff97', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
                      <FaCode /> Estrutura do JSON:
                    </span>
                                        <pre style={{ overflowX: 'auto', margin: 0, color: '#a6ff00' }}>
                      {abaAtiva === 'character' && JSON.stringify({
                          id: item.id,
                          name: item.name,
                          status: item.status,
                          total_episodes: item.episode?.length || 0,
                          featured_in: item.episode // Mostra a lista completa de URLs dos episódios
                      }, null, 2)}

                                            {abaAtiva === 'location' && JSON.stringify({
                                                id: item.id,
                                                name: item.name,
                                                type: item.type,
                                                dimension: item.dimension,
                                                total_residents: item.residents?.length || 0,
                                                residents_list: item.residents // Mostra a lista completa de URLs dos moradores
                                            }, null, 2)}

                                            {abaAtiva === 'episode' && JSON.stringify({
                                                id: item.id,
                                                name: item.name,
                                                code: item.episode,
                                                air_date: item.air_date,
                                                total_characters: item.characters?.length || 0
                                            }, null, 2)}
                    </pre>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}