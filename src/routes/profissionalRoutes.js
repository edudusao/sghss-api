const express = require('express');
const router = express.Router();
const { listar, buscarPorId, cadastrar, atualizar, remover } = require('../controllers/profissionalController');

router.get('/', listar);
router.get('/:id', buscarPorId);
router.post('/', cadastrar);
router.put('/:id', atualizar);
router.delete('/:id', remover);

module.exports = router;
