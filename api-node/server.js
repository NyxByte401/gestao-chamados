const express = require('express');
const db = require('./database');
const app = express();
const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());

// Listar todos os chamados (SELECT)
app.get('/chamados', (req, res) => {
  db.all('SELECT * FROM chamados', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }
    res.json(rows);
  });
});

// Criar um novo chamado (INSERT)
app.post('/chamados', (req, res) => {
  const { titulo, prioridade } = req.body;

  if (!titulo) {
    return res.status(400).json({ erro: 'O campo titulo é obrigatório.' });
  }

  const prioridadeFinal = prioridade || 'Média';
  const sql = 'INSERT INTO chamados (titulo, status, prioridade) VALUES (?, ?, ?)';

  db.run(sql, [titulo, 'Aberto', prioridadeFinal], function (err) {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }
    res.status(201).json({
      id: this.lastID,
      titulo,
      status: 'Aberto',
      prioridade: prioridadeFinal
    });
  });
});

// Atualizar um chamado existente (UPDATE)
app.put('/chamados/:id', (req, res) => {
  const id = Number(req.params.id);
  const { titulo, status, prioridade } = req.body;

  db.get('SELECT * FROM chamados WHERE id = ?', [id], (err, chamado) => {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }
    if (!chamado) {
      return res.status(404).json({ erro: 'Chamado não encontrado.' });
    }

    const novoTitulo = titulo || chamado.titulo;
    const novoStatus = status || chamado.status;
    const novaPrioridade = prioridade || chamado.prioridade;

    const sql = 'UPDATE chamados SET titulo = ?, status = ?, prioridade = ? WHERE id = ?';
    db.run(sql, [novoTitulo, novoStatus, novaPrioridade, id], (err) => {
      if (err) {
        return res.status(500).json({ erro: err.message });
      }
      res.json({
        id,
        titulo: novoTitulo,
        status: novoStatus,
        prioridade: novaPrioridade
      });
    });
  });
});

// Remover um chamado (DELETE)
app.delete('/chamados/:id', (req, res) => {
  const id = Number(req.params.id);

  db.run('DELETE FROM chamados WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ erro: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ erro: 'Chamado não encontrado.' });
    }
    res.json({ mensagem: 'Chamado removido com sucesso.', id });
  });
});

app.listen(3001, () => {
  console.log('Servidor rodando na porta 3001');
});