const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const pacienteRoutes = require('./routes/pacienteRoutes');
const profissionalRoutes = require('./routes/profissionalRoutes');
const consultaRoutes = require('./routes/consultaRoutes');
const { autenticar } = require('./middleware/authMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

// Rotas públicas
app.use('/auth', authRoutes);

// Rotas protegidas
app.use('/pacientes', autenticar, pacienteRoutes);
app.use('/profissionais', autenticar, profissionalRoutes);
app.use('/consultas', autenticar, consultaRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API SGHSS - Sistema de Gestão Hospitalar e de Serviços de Saúde' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor SGHSS rodando na porta ${PORT}`);
});

module.exports = app;
