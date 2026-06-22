import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { FaUserGraduate, FaEnvelope, FaPaperPlane } from 'react-icons/fa';

export default function Sobre() {
    const { setLogAtividade } = useAuth();

    // Registra o acesso ao entrar na página Sobre
    useEffect(() => {
        setLogAtividade({ acao: 'Navegou até a página institucional "Sobre"', horario: new Date() });
    }, [setLogAtividade]);

    const handleSimularEnvio = (e) => {
        e.preventDefault();
        setLogAtividade({ acao: 'Disparou uma mensagem através do Formulário de Contato da página Sobre', horario: new Date() });
        alert('Mensagem enviada interdimensionalmente!');
    };

    return (
        <div style={{ backgroundColor: '#202329', color: 'white', minHeight: '100vh', fontFamily: 'sans-serif' }}>
            <Navbar />
            <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>

                <div style={{ backgroundColor: '#3c3e44', padding: '30px', borderRadius: '8px', border: '1px solid #555', marginBottom: '30px' }}>
                    <h2 style={{ color: '#00ff97', margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FaUserGraduate /> Informações do Desenvolvedor
                    </h2>
                    <p style={{ fontSize: '16px', margin: '5px 0' }}><strong>Nome do Aluno:</strong> Matheus Nascimento Bastos, Bernardo Casella, Igor Filgueiras</p>
                    <p style={{ fontSize: '16px', margin: '5px 0' }}><strong>Curso:</strong> Engenharia / Graduação em Inteligência Artificial (3º Período)</p>
                    <p style={{ fontSize: '16px', margin: '5px 0' }}><strong>Tema Escolhido:</strong> Portal Gun Nexus & Comparador Multiverso de Rick and Morty</p>
                </div>

                <div style={{ backgroundColor: '#3c3e44', padding: '30px', borderRadius: '8px', border: '1px solid #555' }}>
                    <h3 style={{ color: '#00ff97', margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FaEnvelope /> Formulário de Contato
                    </h3>
                    <form onSubmit={handleSimularEnvio} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input type="text" placeholder="Assunto" style={{ padding: '12px', borderRadius: '5px', border: 'none', backgroundColor: '#202329', color: 'white' }} required />
                        <textarea placeholder="Escreva sua mensagem dimensional..." rows="4" style={{ padding: '12px', borderRadius: '5px', border: 'none', backgroundColor: '#202329', color: 'white', resize: 'none' }} required></textarea>
                        <button type="submit" style={{ padding: '12px', borderRadius: '5px', border: 'none', backgroundColor: '#00ff97', color: '#202329', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' }}>
                            <FaPaperPlane /> Enviar Mensagem (Carol Rh)
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}