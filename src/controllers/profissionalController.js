const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

const listar = (req, res) => res.json(db.profissionais);

const buscarPorId = (req, res) => {
  const prof = db.profissionais.find(p => p.id === req.params.id);
  if (!prof) return res.status(404).json({ erro: 'Profissional não encontrado' });
  res.json(prof);
};

const cadastrar = (req, res) => {
  const { nome, cpf, crm, especialidade, email, telefone } = req.body;

  if (!nome || !crm || !especialidade) {
    return res.status(400).json({ erro: 'Nome, CRM e especialidade são obrigatórios' });
  }

  const novo = {
    id: uuidv4(),
    nome,
    cpf,
    crm,
    especialidade,
    email,
    telefone,
    criadoEm: new Date().toISOString()
  };

  db.profissionais.push(novo);
  res.status(201).json({ mensagem: 'Profissional cadastrado com sucesso', profissional: novo });
};

const atualizar = (req, res) => {
  const index = db.profissionais.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: 'Profissional não encontrado' });

  db.profissionais[index] = { ...db.profissionais[index], ...req.body, id: req.params.id };
  res.json({ mensagem: 'Profissional atualizado com sucesso', profissional: db.profissionais[index] });
};

const remover = (req, res) => {
  const index = db.profissionais.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: 'Profissional não encontrado' });

  db.profissionais.splice(index, 1);
  res.json({ mensagem: 'Profissional removido com sucesso' });
};

module.exports = { listar, buscarPorId, cadastrar, atualizar, remover };
