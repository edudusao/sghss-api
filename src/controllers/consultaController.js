const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

const listar = (req, res) => res.json(db.consultas);

const buscarPorId = (req, res) => {
  const consulta = db.consultas.find(c => c.id === req.params.id);
  if (!consulta) return res.status(404).json({ erro: 'Consulta não encontrada' });
  res.json(consulta);
};

const agendar = (req, res) => {
  const { pacienteId, profissionalId, dataHora, tipo, observacoes } = req.body;

  if (!pacienteId || !profissionalId || !dataHora) {
    return res.status(400).json({ erro: 'pacienteId, profissionalId e dataHora são obrigatórios' });
  }

  const paciente = db.pacientes.find(p => p.id === pacienteId);
  if (!paciente) return res.status(404).json({ erro: 'Paciente não encontrado' });

  const nova = {
    id: uuidv4(),
    pacienteId,
    profissionalId,
    dataHora,
    tipo: tipo || 'PRESENCIAL',
    status: 'AGENDADA',
    observacoes: observacoes || '',
    criadoEm: new Date().toISOString()
  };

  db.consultas.push(nova);
  res.status(201).json({ mensagem: 'Consulta agendada com sucesso', consulta: nova });
};

const cancelar = (req, res) => {
  const index = db.consultas.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: 'Consulta não encontrada' });

  db.consultas[index].status = 'CANCELADA';
  res.json({ mensagem: 'Consulta cancelada com sucesso', consulta: db.consultas[index] });
};

module.exports = { listar, buscarPorId, agendar, cancelar };
