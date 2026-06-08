const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'O título é obrigatório'],
      trim: true,
    },
    autor: {
      type: String,
      required: [true, 'O autor é obrigatório'],
      trim: true,
    },
    editora: {
      type: String,
      trim: true,
      default: null,
    },
    ano_publicacao: {
      type: Number,
      min: [1000, 'Ano inválido'],
      max: [new Date().getFullYear(), 'Ano não pode ser no futuro'],
      default: null,
    },
    isbn: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      default: null,
    },
    genero: {
      type: String,
      trim: true,
      default: null,
    },
    disponivel: {
      type: Boolean,
      default: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);