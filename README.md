# Sistema de Gestão de Chamados (Help Desk / ITSM)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Aplicação **fullstack** de Gestão de Chamados desenvolvida para simular o fluxo básico de atendimento de TI (abertura, acompanhamento, resolução e exclusão de tickets), com **API REST**, **persistência real em banco de dados relacional** e **interface web responsiva**.

## Funcionalidades
- **Listagem de chamados:** exibe todos os tickets registrados no banco de dados.
- **Abertura de chamado:** formulário com descrição do problema e nível de prioridade (`Alta`, `Média`, `Baixa`).
- **Atualização de status:** permite marcar um chamado aberto como `Resolvido` com um clique.
- **Exclusão de chamado:** remove registros diretamente do banco de dados.
- **Persistência de dados:** os registros permanecem salvos mesmo após reiniciar o servidor.

## Tecnologias utilizadas
- **Backend:** Node.js, Express
- **Banco de Dados:** SQLite (`sqlite3`)
- **Frontend:** HTML5, CSS3, JavaScript (Fetch API)
- **Testes de API:** `curl`

## Estrutura do projeto

```text
gestao-chamados/
├── .gitignore
├── README.md
└── api-node/
    ├── public/
    │   └── index.html      # Interface web (HTML/CSS/JS)
    ├── database.js         # Conexão e criação da tabela no SQLite
    ├── server.js           # Servidor Express e rotas da API REST
    ├── package.json
    └── package-lock.json