import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BiLogOut } from 'react-icons/bi';
import { FaInfoCircle, FaTerminal, FaBalanceScale } from 'react-icons/fa';

export default function Navbar() {
    const { logout } = useAuth();

    return (
        <nav style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            backgroundColor: '#282c34', padding: '15px 20px', borderBottom: '2px solid #3c3e44'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaTerminal color="#00ff97" size={20} />
                <span style={{ fontWeight: 'bold', fontSize: '18px', color: 'white' }}>Portal Gun Nexus</span>
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <Link to="/" style={{ color: '#00ff97', textDecoration: 'none', fontWeight: 'bold' }}>🌌 Guia</Link>
                <Link to="/comparador" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <FaBalanceScale color="#00ff97" /> Comparador
                </Link>
                <Link to="/sobre" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <FaInfoCircle /> Sobre
                </Link>
                <button onClick={logout} style={{
                    display: 'flex', alignItems: 'center', gap: '5px', padding: '8px 12px',
                    backgroundColor: '#ff6b6b', color: 'white', border: 'none', borderRadius: '5px',
                    cursor: 'pointer', fontWeight: 'bold'
                }}>
                    <BiLogOut /> Sair
                </button>
            </div>
        </nav>
    );
}