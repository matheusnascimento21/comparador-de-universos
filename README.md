# Portal Gun Nexus & Comparador Multiverso 🌌 (Rick and Morty)

Este é um sistema web responsivo e dinâmico desenvolvido em **React + Vite**, baseado no universo da série animada *Rick and Morty*. A aplicação oferece uma experiência imersiva e reativa através de animações temáticas, consumo detalhado da API oficial e um mecanismo de auditoria automatizado em tempo real utilizando o EmailJS.

---

## 🚀 Descrição do Projeto

O sistema simula uma central interdimensional que consome dados em tempo real da **Rick and Morty API**. Ele foi projetado com foco em segurança de rotas, modularização de componentes e rastreamento de experiência do usuário.

### Principais Funcionalidades:
* **Login com Transição Imersiva:** Carregamento animado de portais via CSS nativo (`@keyframes`) que transporta visualmente o usuário para dentro do painel após a validação.
* **Guia Interdimensional (Dashboard):** Listagem de Personagens, Universos/Locais e Episódios dividida por abas reativas, exibindo a estrutura do JSON bruto de cada resposta.
* **Comparador de Universos:** Ferramenta avançada para analisar dados físico-quânticos e densidade populacional de duas localizações diferentes lado a lado.
* **Filtro e Busca Dinâmica:** Pesquisa textual instantânea que atualiza os elementos em tempo real.
* **Página "Sobre" institucional:** Dados de desenvolvimento do projeto e um formulário de contato integrado.
* **Auditoria Automatizada:** O sistema monitora de forma invisível os cliques, termos pesquisados e abas visitadas durante toda a sessão. No momento em que o usuário clica em "Sair", um relatório completo de auditoria é enviado para o e-mail de quem estava logado.
* **Proteção de Acesso:** Rotas internas totalmente protegidas por segurança privada (Router Guard) e página 404 customizada para dimensões inexistentes.

---

## 🛠️ Instruções de Execução

Siga os passos abaixo para clonar, configurar e rodar a aplicação localmente:

### Pré-requisitos
* [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada).
* Gerenciador de pacotes `npm` ou `yarn`.

### Passo a Passo

1. **Clonar o Repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/portal-gun-nexus.git](https://github.com/seu-usuario/portal-gun-nexus.git)
   cd portal-gun-nexus

👥 Integrantes do Grupo
Matheus Nascimento Bastos

Curso: Engenharia / Graduação em Inteligência Artificial (3º Período)

Instituição: UniAcademia

Contribuição: Arquitetura estrutural das páginas, estilização dos portais animados via CSS nativo, consumo das rotas da API, gerenciamento global de rotas autenticadas e integração lógica com a API do EmailJS para envio do histórico de auditoria no logout.

📂 Organização Clara do Projeto
O código-fonte da aplicação está rigidamente segmentado de acordo com as seguintes responsabilidades arquiteturais:

🧩 1. Componentes (src/components/)
Elementos de interface modulares, isolados e reutilizáveis ao longo do sistema:

Navbar.jsx: Menu superior fixo responsável pela navegação estrutural e pelo acionamento assíncrono do método de logout com auditoria.

📄 2. Páginas (src/pages/)
As views completas acopladas ao sistema de roteamento do React Router DOM:

Login.jsx: Tela pública de autenticação contendo o formulário e as animações de transição de viagem interdimensional de tela cheia.

Dashboard.jsx: Painel principal indexado por abas dinâmicas para controle e exibição unificada dos dados.

Comparador.jsx: Tela de análise e comparação lado a lado de disparidades populacionais e físicas de localizações do multiverso.

Sobre.jsx: Página contendo as informações acadêmicas do desenvolvedor e o formulário de envio de mensagens de contato.

⚙️ 3. Serviços (src/context/ & Endpoints externos)
Camada responsável pelas integrações com serviços de terceiros, controle de estado global e regras de persistência de dados:

AuthContext.jsx: Serviço de autenticação persistida e gerenciamento dinâmico da fila de logs. Inicializa a comunicação com a biblioteca do EmailJS e manipula as chamadas de envio de e-mails dinâmicos.

Consumo de API Externa: Requisições assíncronas assinaladas diretamente à Rick and Morty REST API (https://rickandmortyapi.com/api/).

🧬 Exemplos de JSON Formatado Exibido na Aplicação
O sistema consome os dados originais da API e renderiza as estruturas brutas em formato JSON diretamente na interface do usuário dentro dos cards correspondentes da Dashboard:

1. JSON de Personagem (character)
   JSON
   {
   "id": 1,
   "name": "Rick Sanchez",
   "status": "Alive",
   "total_episodes": 51,
   "featured_in": [
   "[https://rickandmortyapi.com/api/episode/1](https://rickandmortyapi.com/api/episode/1)",
   "[https://rickandmortyapi.com/api/episode/2](https://rickandmortyapi.com/api/episode/2)"
   ]
   }

2. JSON de Universo / Localização (location)
   JSON
   {
   "id": 1,
   "name": "Earth (C-137)",
   "type": "Planet",
   "dimension": "Dimension C-137",
   "total_residents": 27,
   "residents_list": [
   "[https://rickandmortyapi.com/api/character/38](https://rickandmortyapi.com/api/character/38)",
   "[https://rickandmortyapi.com/api/character/45](https://rickandmortyapi.com/api/character/45)"
   ]
   }

3. JSON de Episódio (episode)
   JSON
   {
   "id": 1,
   "name": "Pilot",
   "code": "S01E01",
   "air_date": "December 2, 2013",
   "total_characters": 19
   }
