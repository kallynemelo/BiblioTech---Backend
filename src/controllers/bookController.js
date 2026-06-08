const Book = require('../models/Book');

// GET /api/books - Listar todos os livros
const getAllBooks = async (req, res) => {
  try {
    const { search, genero, disponivel } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { titulo: { $regex: search, $options: 'i' } },
        { autor: { $regex: search, $options: 'i' } },
      ];
    }

    if (genero) filter.genero = genero;
    if (disponivel !== undefined) filter.disponivel = disponivel === 'true';

    const books = await Book.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Erro ao buscar livros', error: error.message });
  }
};

// GET /api/books/:id - Buscar livro por ID
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Livro não encontrado' });
    }
    return res.status(200).json({ success: true, data: book });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Erro ao buscar livro', error: error.message });
  }
};

// POST /api/books - Criar novo livro
const createBook = async (req, res) => {
  try {
    const { titulo, autor, editora, ano_publicacao, isbn, genero, disponivel } = req.body;

    if (!titulo || !autor) {
      return res.status(400).json({ success: false, message: 'Título e autor são obrigatórios' });
    }

    const book = await Book.create({ titulo, autor, editora, ano_publicacao, isbn, genero, disponivel, user: req.user._id });
    return res.status(201).json({ success: true, message: 'Livro cadastrado com sucesso', data: book });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'ISBN já cadastrado' });
    }
    return res.status(500).json({ success: false, message: 'Erro ao cadastrar livro', error: error.message });
  }
};

// PUT /api/books/:id - Atualizar livro
const updateBook = async (req, res) => {
  try {
    const { titulo, autor, editora, ano_publicacao, isbn, genero, disponivel } = req.body;

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { titulo, autor, editora, ano_publicacao, isbn, genero, disponivel },
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ success: false, message: 'Livro não encontrado' });
    }

    return res.status(200).json({ success: true, message: 'Livro atualizado com sucesso', data: book });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Erro ao atualizar livro', error: error.message });
  }
};

// DELETE /api/books/:id - Excluir livro
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Livro não encontrado' });
    }
    return res.status(200).json({ success: true, message: 'Livro excluído com sucesso' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Erro ao excluir livro', error: error.message });
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };