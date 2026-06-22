import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Comparador from './pages/Comparador'; // Verifique se o arquivo chama-se Comparador.jsx nas suas páginas
import Sobre from './pages/Sobre';           // Verifique se o arquivo chama-se Sobre.jsx nas suas páginas

// Guarda de segurança para rotas privadas
const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    return user ? children : <Navigate to="/login" replace />;
};

export default function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Rota Pública */}
                    <Route path="/login" element={<Login />} />

                    {/* Rotas Privadas e Protegidas (Sincronizadas com a Navbar) */}
                    <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/comparador" element={<ProtectedRoute><Comparador /></ProtectedRoute>} />
                    <Route path="/sobre" element={<ProtectedRoute><Sobre /></ProtectedRoute>} />

                    {/* Rota Global 404 para URLs incorretas */}
                    <Route path="*" element={
                        <div style={{ backgroundColor: '#202329', color: 'white', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
                            <h1 style={{ color: '#ff6b6b', fontSize: '48px', margin: '0' }}>404</h1>
                            <h2 style={{ color: '#00ff97' }}>Esta dimensão não existe no multiverso!</h2>
                            <a href="/" style={{ color: 'white', marginTop: '15px', textDecoration: 'none', fontWeight: 'bold', border: '1px solid #00ff97', padding: '10px 20px', borderRadius: '5px' }}>Voltar para a Cidadela</a>
                        </div>
                    } />
                </Routes>
            </Router>
        </AuthProvider>
    );
}