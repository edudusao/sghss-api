// Banco de dados em memória para demonstração do SGHSS
const db = {
  usuarios: [
    {
      id: '1',
      nome: 'Admin SGHSS',
      email: 'admin@sghss.com',
      // senha: admin123
      senha: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
      perfil: 'ADMINISTRADOR'
    }
  ],
  pacientes: [
    {
      id: '1',
      nome: 'João Silva',
      cpf: '123.456.789-00',
      dataNascimento: '1985-03-15',
      telefone: '(11) 98765-4321',
      email: 'joao.silva@email.com',
      endereco: 'Rua das Flores, 123 - São Paulo/SP',
      historicoClinico: 'Hipertensão arterial',
      criadoEm: new Date().toISOString()
    }
  ],
  profissionais: [
    {
      id: '1',
      nome: 'Dra. Maria Oliveira',
      cpf: '987.654.321-00',
      crm: 'CRM/SP 123456',
      especialidade: 'Cardiologia',
      email: 'maria.oliveira@sghss.com',
      telefone: '(11) 91234-5678',
      criadoEm: new Date().toISOString()
    }
  ],
  consultas: [
    {
      id: '1',
      pacienteId: '1',
      profissionalId: '1',
      dataHora: '2025-04-01T10:00:00',
      tipo: 'PRESENCIAL',
      status: 'AGENDADA',
      observacoes: 'Consulta de rotina',
      criadoEm: new Date().toISOString()
    }
  ]
};

module.exports = db;
