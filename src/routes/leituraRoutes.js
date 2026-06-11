const express = require('express');
const router = express.Router();
const LeituraController = require('../controllers/LeituraController');

// Definição dos pontos de extremidade (Endpoints)
router.get('/', LeituraController.getAll);          // Listar paginado
router.post('/', LeituraController.create);         // Criar leitura
router.delete('/', LeituraController.deleteAll);    // Limpar tabela completa

router.get('/:id', LeituraController.getById);      // Buscar por ID específico
router.put('/:id', LeituraController.update);       // Atualizar registro por ID
router.delete('/:id', LeituraController.delete);    // Remover registro por ID

module.exports = router;