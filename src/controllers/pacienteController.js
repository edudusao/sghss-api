const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

const listar = (req, res) => {
  res.json(db.pacientes);
};

const buscarPorId = (req, res) => {
  const paciente = db.pacientes.find(p => p.id === req.params.id);
  if (!paciente) return res.status(404).json({ erro: 'Paciente não encontrado' });
  res.json(paciente);
};

const cadastrar = (req, res) => {
  const { nome, cpf, dataNascimento, telefone, email, endereco, historicoClinico } = req.body;

  if (!nome || !cpf) {
    return res.status(400).json({ erro: 'Nome e CPF são obrigatórios' });
  }

  const cpfExiste = db.pacientes.find(p => p.cpf === cpf);
  if (cpfExiste) {
    return res.status(409).json({ erro: 'CPF já cadastrado' });
  }

  const novoPaciente = {
    id: uuidv4(),
    nome,
    cpf,
    dataNascimento,
    telefone,
    email,
    endereco,
    historicoClinico: historicoClinico || '',
    criadoEm: new Date().toISOString()
  };

  db.pacientes.push(novoPaciente);
  res.status(201).json({ mensagem: 'Paciente cadastrado com sucesso', paciente: novoPaciente });
};

const atualizar = (req, res) => {
  const index = db.pacientes.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: 'Paciente não encontrado' });

  db.pacientes[index] = { ...db.pacientes[index], ...req.body, id: req.params.id };
  res.json({ mensagem: 'Paciente atualizado com sucesso', paciente: db.pacientes[index] });
};

const remover = (req, res) => {
  const index = db.pacientes.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: 'Paciente não encontrado' });

  db.pacientes.splice(index, 1);
  res.json({ mensagem: 'Paciente removido com sucesso' });
};

module.exports = { listar, buscarPorId, cadastrar, atualizar, remover };
