# SGHSS - Sistema de Gestão Hospitalar e de Serviços de Saúde

API REST desenvolvida em Node.js com Express para o Projeto Multidisciplinar - UNINTER 2025.

## Tecnologias
- Node.js + Express
- JWT (autenticação)
- BCrypt (criptografia de senhas)
- Armazenamento em memória (simulação de banco de dados)

## Como executar

```bash
npm install
npm start
```
Servidor disponível em: http://localhost:3000

## Credenciais de teste
- Email: admin@sghss.com
- Senha: admin123

## Endpoints

### Autenticação (público)
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /auth/login | Login e geração de token JWT |
| POST | /auth/registrar | Cadastro de novo usuário |

### Pacientes (requer token)
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /pacientes | Listar todos os pacientes |
| GET | /pacientes/:id | Buscar paciente por ID |
| POST | /pacientes | Cadastrar novo paciente |
| PUT | /pacientes/:id | Atualizar dados do paciente |
| DELETE | /pacientes/:id | Remover paciente |

### Profissionais de Saúde (requer token)
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /profissionais | Listar todos os profissionais |
| GET | /profissionais/:id | Buscar profissional por ID |
| POST | /profissionais | Cadastrar profissional |
| PUT | /profissionais/:id | Atualizar profissional |
| DELETE | /profissionais/:id | Remover profissional |

### Consultas (requer token)
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /consultas | Listar todas as consultas |
| GET | /consultas/:id | Buscar consulta por ID |
| POST | /consultas | Agendar nova consulta |
| PATCH | /consultas/:id/cancelar | Cancelar consulta |

## Segurança
- Autenticação via JWT com validade de 8 horas
- Senhas criptografadas com BCrypt
- Rotas protegidas por middleware de autenticação
- Conformidade com boas práticas da LGPD
