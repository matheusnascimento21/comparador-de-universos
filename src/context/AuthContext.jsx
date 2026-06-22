import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import emailjs from '@emailjs/browser';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeAccessLogs, setActiveAccessLogs] = useState([]);

    useEffect(() => {
        // Inicializa o EmailJS com a sua Public Key
        emailjs.init("u149C__QTG59I23Eg");
    }, []);

    useEffect(() => {
        const savedUser = localStorage.getItem('rickMortyUser');
        if (savedUser) {
            const userData = JSON.parse(savedUser);
            setUser(userData);
        }
        setLoading(false);
    }, []);

    // Função para acumular o histórico de navegação na sessão ativa
    const setLogAtividade = useCallback((logEntry) => {
        setActiveAccessLogs((prevLogs) => [
            ...prevLogs,
            {
                acao: logEntry.acao,
                horario: logEntry.horario.toLocaleString('pt-BR'),
            },
        ]);
    }, []);

    const login = async (nome, email) => {
        const userData = { nome, email, id_sessao: Date.now() };
        setUser(userData);
        localStorage.setItem('rickMortyUser', JSON.stringify(userData));
        setLogAtividade({ acao: 'Acesso realizado e autenticado no sistema', horario: new Date() });
    };

    const logout = async () => {
        try {
            const logsFinais = [
                ...activeAccessLogs,
                { acao: 'Usuário solicitou o encerramento da sessão', horario: new Date().toLocaleString('pt-BR') }
            ];

            const logsFormatados = logsFinais
                .map(log => `[${log.horario}] - ${log.acao}`)
                .join('\n');

            const resumoFinal = `
Relatório de Auditoria de Acesso e Navegação

Usuário: ${user?.nome}
E-mail: ${user?.email}
ID da Sessão: ${user?.id_sessao}

--- HISTÓRICO DE ATIVIDADES NO SITE ---
${logsFormatados}
---------------------------------------
Portal Gun Nexus - Registrado por equipe G6
      `;

            // CONFIGURAÇÃO DINÂMICA: Envia para quem estiver logado no momento
            const templateParams = {
                to_name: user?.nome,         // Passa o nome dinâmico para o template
                to_email: user?.email,       // ATENÇÃO: Envia para o e-mail digitado no login (Qualquer e-mail!)
                session_report: resumoFinal, // Envia o texto completo do relatório
            };

            // ATENÇÃO: Lembre-se de substituir o primeiro parâmetro pelo seu Service ID real do painel do EmailJS
            // e o segundo parâmetro pelo seu Template ID real de auditoria
            await emailjs.send("service_5ul7hw6", "template_9scbdjr", templateParams);
            console.log(`Auditoria enviada com sucesso para o e-mail dinâmico: ${user?.email}`);

        } catch (error) {
            console.error("Falha ao disparar e-mail de auditoria no logout:", error);
        } finally {
            // Limpa os estados locais, limpa a sessão e desloga
            setUser(null);
            localStorage.removeItem('rickMortyUser');
            setActiveAccessLogs([]);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, setLogAtividade }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);