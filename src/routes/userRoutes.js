const express = require('express');
const router = express.Router();
const { createUser, listUsers } = require('../controllers/UserController');

// POST /api/users - Cadastrar novo usuário (apenas admin)
router.post('/', createUser);

// GET /api/users - Listar todos os usuários (apenas admin)
router.get('/', listUsers);

module.exports = router;