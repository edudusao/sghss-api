const express = require('express');
const router = express.Router();
const { listar, buscarPorId, agendar, cancelar } = require('../controllers/consultaController');

router.get('/', listar);
router.get('/:id', buscarPorId);
router.post('/', agendar);
router.patch('/:id/cancelar', cancelar);

module.exports = router;
