import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RingLoader } from 'react-spinners';

export default function Login() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingInicial, setLoadingInicial] = useState(true);
    const { login } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoadingInicial(false);
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nome || !email) {
            alert('Por favor, preencha todos os campos!');
            return;
        }

        setLoading(true);

        setTimeout(async () => {
            try {
                await login(nome, email);
                navigate('/');
            } catch (error) {
                console.error("Erro ao realizar autenticação:", error);
                alert("Houve um erro ao tentar sintonizar sua conta. Tente novamente!");
                setLoading(false);
            }
        }, 2300);
    };

    if (loadingInicial) {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                height: '100vh', backgroundColor: '#202329', color: '#00ff97', fontFamily: 'sans-serif', gap: '20px'
            }}>
                <RingLoader color="#00ff97" size={100} />
                <h2 style={{ letterSpacing: '2px' }}>SINTONIZANDO DIMENSÃO DE ACESSO...</h2>
            </div>
        );
    }

    if (loading) {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                height: '100vh', backgroundColor: '#1a1c20', fontFamily: 'sans-serif', overflow: 'hidden', position: 'relative'
            }}>
                <style>{`
          @keyframes expandirPortal {
            0% { transform: scale(0.3) rotate(0deg); opacity: 0; }
            30% { opacity: 1; }
            100% { transform: scale(3.5) rotate(720deg); opacity: 0; }
          }
          @keyframes sugarPersonagens {
            0% { transform: scale(1.5) rotate(0deg); opacity: 0; }
            20% { opacity: 1; transform: scale(1.1) rotate(45deg); }
            100% { transform: scale(0) rotate(-360deg); opacity: 0; }
          }
        `}</style>

                <div style={{
                    position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
                    background: 'radial-gradient(circle, #a6ff00 0%, #00ff97 45%, #1a1c20 75%)',
                    animation: 'expandirPortal 2.3s ease-in-out infinite', boxShadow: '0 0 120px #00ff97', zIndex: 1
                }} />

                <div style={{ display: 'flex', gap: '30px', zIndex: 5, animation: 'sugarPersonagens 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards' }}>
                    <div style={{ textAlign: 'center' }}>
                        <img src="https://rickandmortyapi.com/api/character/avatar/1.jpeg" alt="Rick" style={{ width: '130px', height: '130px', borderRadius: '50%', border: '4px solid #00ff97', boxShadow: '0 0 20px #00ff97' }} />
                        <p style={{ color: '#00ff97', fontWeight: 'bold', margin: '5px 0 0 0' }}>Rick</p>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <img src="https://rickandmortyapi.com/api/character/avatar/2.jpeg" alt="Morty" style={{ width: '110px', height: '110px', borderRadius: '50%', border: '4px solid #00ff97', boxShadow: '0 0 20px #00ff97' }} />
                        <p style={{ color: '#00ff97', fontWeight: 'bold', margin: '5px 0 0 0' }}>Morty</p>
                    </div>
                </div>

                <h1 style={{ color: '#00ff97', zIndex: 5, marginTop: '5px', letterSpacing: '3px', textShadow: '0 0 15px #00ff97' }}>
                    SALTA PARA O PORTAL! TRANSITANDO DE DIMENSÃO...
                </h1>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#202329', fontFamily: 'sans-serif', overflow: 'hidden', position: 'relative' }}>
            <style>{`
        @keyframes pulsarPortalMini {
          0%, 100% { transform: scale(1) rotate(0deg); box-shadow: 0 0 30px rgba(0,255,151,0.5); }
          50% { transform: scale(1.05) rotate(180deg); box-shadow: 0 0 50px rgba(0,255,151,0.8); }
        }
        @keyframes saltarPersonagensMini {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

            <div style={{ position: 'relative', width: '300px', height: '200px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '-20px', zIndex: 2 }}>
                <div style={{ position: 'absolute', width: '180px', height: '180px', borderRadius: '50%', background: 'radial-gradient(circle, #a6ff00 10%, #00ff97 60%, #202329 95%)', animation: 'pulsarPortalMini 4s infinite linear', opacity: 0.8, zIndex: 1 }} />
                <img src="https://rickandmortyapi.com/api/character/avatar/1.jpeg" alt="Rick" style={{ position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', border: '4px solid #00ff97', left: '40px', top: '40px', zIndex: 3, animation: 'saltarPersonagensMini 1s ease-out forwards' }} />
                <img src="https://rickandmortyapi.com/api/character/avatar/2.jpeg" alt="Morty" style={{ position: 'absolute', width: '85px', height: '85px', borderRadius: '50%', border: '4px solid #00ff97', right: '50px', bottom: '20px', zIndex: 3, animation: 'saltarPersonagensMini 1.2s ease-out forwards' }} />
            </div>

            <div style={{ backgroundColor: '#3c3e44', padding: '35px', borderRadius: '12px', boxShadow: '0px 8px 24px rgba(0,0,0,0.4)', textAlign: 'center', width: '320px', zIndex: 4, border: '1px solid #00ff97' }}>
                <h2 style={{ margin: '0 0 5px 0', color: '#00ff97' }}>Multiverse Login</h2>
                <p style={{ color: '#9e9e9e', fontSize: '14px', marginTop: '0' }}>A dimensão foi sintonizada com sucesso!</p>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                    <input type="text" placeholder="Seu Nome" value={nome} onChange={(e) => setNome(e.target.value)} style={{ padding: '12px', borderRadius: '5px', border: 'none', fontSize: '16px', backgroundColor: '#202329', color: 'white' }} required />
                    <input type="email" placeholder="Seu E-mail" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '12px', borderRadius: '5px', border: 'none', fontSize: '16px', backgroundColor: '#202329', color: 'white' }} required />
                    <button type="submit" style={{ padding: '12px', borderRadius: '5px', border: 'none', backgroundColor: '#00ff97', color: '#202329', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,255,151,0.3)' }}>Wubba Lubba Dub Dub!</button>
                </form>
            </div>
        </div>
    );
}