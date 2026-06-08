const express = require('express');
const router = express.Router();
const { getAllBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/bookController');
const { validateBook } = require('../middlewares/validateMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// GET    /api/books          - Listar todos os livros
// GET    /api/books/:id      - Buscar livro por ID
// POST   /api/books          - Criar novo livro
// PUT    /api/books/:id      - Atualizar livro
// DELETE /api/books/:id      - Excluir livro

router.get('/', authMiddleware, getAllBooks);
router.get('/:id', authMiddleware, getBookById);
router.post('/', authMiddleware, validateBook, createBook);
router.put('/:id', authMiddleware, validateBook, updateBook);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteBook);

module.exports = router;