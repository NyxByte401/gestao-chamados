const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Cria (ou abre) o arquivo do banco de dados dentro da pasta api-node
const dbPath = path.resolve(__dirname, 'chamados.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar no SQLite:', err.message);
  } else {
    console.log('Conectado ao banco de dados SQLite.');
  }
});

// Cria a tabela 'chamados' caso ela ainda não exista
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS chamados (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Aberto',
      prioridade TEXT NOT NULL DEFAULT 'Média'
    )
  `);
});

module.exports = db;