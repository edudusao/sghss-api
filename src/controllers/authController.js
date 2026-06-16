const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models/db');
const { SECRET } = require('../middleware/authMiddleware');

const login = (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Email e senha são obrigatórios' });
  }

  const usuario = db.usuarios.find(u => u.email === email);
  if (!usuario) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  const senhaValida = bcrypt.compareSync(senha, usuario.senha);
  if (!senhaValida) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email, perfil: usuario.perfil },
    SECRET,
    { expiresIn: '8h' }
  );

  res.json({
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil
    }
  });
};

const registrar = (req, res) => {
  const { nome, email, senha, perfil } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Nome, email e senha são obrigatórios' });
  }

  const emailExiste = db.usuarios.find(u => u.email === email);
  if (emailExiste) {
    return res.status(409).json({ erro: 'Email já cadastrado' });
  }

  const senhaHash = bcrypt.hashSync(senha, 10);
  const novoUsuario = {
    id: String(db.usuarios.length + 1),
    nome,
    email,
    senha: senhaHash,
    perfil: perfil || 'PACIENTE'
  };

  db.usuarios.push(novoUsuario);
  res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso', id: novoUsuario.id });
};

module.exports = { login, registrar };
