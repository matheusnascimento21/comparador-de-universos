import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { RingLoader } from 'react-spinners';
import { FaBalanceScale, FaGlobe, FaUsers } from 'react-icons/fa';

export default function Comparador() {
    const [locais, setLocais] = useState([]);
    const [loading, setLoading] = useState(true);
    const { setLogAtividade } = useAuth();

    const [universo1Id, setUniverso1Id] = useState('');
    const [universo2Id, setUniverso2Id] = useState('');
    const [dadosUni1, setDadosUni1] = useState(null);
    const [dadosUni2, setDadosUni2] = useState(null);

    // Registra o acesso ao abrir o Comparador
    useEffect(() => {
        setLogAtividade({ acao: 'Navegou até a ferramenta de Comparador de Universos', horario: new Date() });
    }, [setLogAtividade]);

    useEffect(() => {
        fetch('https://rickandmortyapi.com/api/location')
            .then(res => res.json())
            .then(data => {
                setLocais(data.results);
                setLoading(false);
            });
    }, []);

    const handleSelectUniverso1 = (e) => {
        const id = e.target.value;
        setUniverso1Id(id);
        if(id) {
            const nomeLocal = locais.find(l => l.id === parseInt(id))?.name;
            setLogAtividade({ acao: `Selecionou o local "${nomeLocal}" no quadrante Alfa`, horario: new Date() });
        }
    };

    const handleSelectUniverso2 = (e) => {
        const id = e.target.value;
        setUniverso2Id(id);
        if(id) {
            const nomeLocal = locais.find(l => l.id === parseInt(id))?.name;
            setLogAtividade({ acao: `Selecionou o local "${nomeLocal}" no quadrante Beta`, horario: new Date() });
        }
    };

    useEffect(() => {
        if (!universo1Id) { setDadosUni1(null); return; }
        fetch(`https://rickandmortyapi.com/api/location/${universo1Id}`)
            .then(res => res.json())
            .then(data => setDadosUni1(data));
    }, [universo1Id]);

    useEffect(() => {
        if (!universo2Id) { setDadosUni2(null); return; }
        fetch(`https://rickandmortyapi.com/api/location/${universo2Id}`)
            .then(res => res.json())
            .then(data => setDadosUni2(data));
    }, [universo2Id]);

    return (
        <div style={{ backgroundColor: '#202329', color: 'white', minHeight: '100vh', fontFamily: 'sans-serif' }}>
            <Navbar />
            <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
                <h2 style={{ color: '#00ff97', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FaBalanceScale /> Comparador de Universos
                </h2>

                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center' }}><RingLoader color="#00ff97" /></div>
                ) : (
                    <>
                        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', margin: '30px 0' }}>
                            <select value={universo1Id} onChange={handleSelectUniverso1} style={{ padding: '12px', borderRadius: '5px', width: '45%', backgroundColor: '#3c3e44', color: 'white', border: '1px solid #555' }}>
                                <option value="">-- Escolha o Universo Alfa --</option>
                                {locais.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                            </select>

                            <select value={universo2Id} onChange={handleSelectUniverso2} style={{ padding: '12px', borderRadius: '5px', width: '45%', backgroundColor: '#3c3e44', color: 'white', border: '1px solid #555' }}>
                                <option value="">-- Escolha o Universo Beta --</option>
                                {locais.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                            </select>
                        </div>

                        <div style={{ display: 'flex', gap: '25px', justifyContent: 'space-between' }}>
                            <div style={{ flex: 1, backgroundColor: '#3c3e44', padding: '25px', borderRadius: '8px', border: dadosUni1 ? '2px solid #00ff97' : '1px dashed #555', minHeight: '180px' }}>
                                {dadosUni1 ? (
                                    <>
                                        <h3 style={{ color: '#00ff97', margin: '0 0 15px 0' }}><FaGlobe /> {dadosUni1.name}</h3>
                                        <p><strong>Tipo:</strong> {dadosUni1.type}</p>
                                        <p>🌌 <strong>Dimensão:</strong> {dadosUni1.dimension}</p>
                                        <p><FaUsers /> <strong>Moradores:</strong> {dadosUni1.residents?.length || 0}</p>
                                    </>
                                ) : <p style={{ color: '#9e9e9e', textAlign: 'center', paddingTop: '50px' }}>Aguardando conexão quadrante Alfa...</p>}
                            </div>

                            <div style={{ flex: 1, backgroundColor: '#3c3e44', padding: '25px', borderRadius: '8px', border: dadosUni2 ? '2px solid #00ff97' : '1px dashed #555', minHeight: '180px' }}>
                                {dadosUni2 ? (
                                    <>
                                        <h3 style={{ color: '#00ff97', margin: '0 0 15px 0' }}><FaGlobe /> {dadosUni2.name}</h3>
                                        <p><strong>Tipo:</strong> {dadosUni2.type}</p>
                                        <p>🌌 <strong>Dimensão:</strong> {dadosUni2.dimension}</p>
                                        <p><FaUsers /> <strong>Moradores:</strong> {dadosUni2.residents?.length || 0}</p>
                                    </>
                                ) : <p style={{ color: '#9e9e9e', textAlign: 'center', paddingTop: '50px' }}>Aguardando conexão quadrante Beta...</p>}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}