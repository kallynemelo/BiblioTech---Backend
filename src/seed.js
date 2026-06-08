require('dotenv').config();
const connectDatabase = require('./config/database');
const Book = require('./models/Book');
const User = require('./models/User');

const livros = [
  { titulo: 'Dom Casmurro', autor: 'Machado de Assis', editora: 'Garnier', ano_publicacao: 1899, genero: 'Romance', isbn: '978-85-001-0001-1', disponivel: true },
  { titulo: 'O Cortiço', autor: 'Aluísio Azevedo', editora: 'Garnier', ano_publicacao: 1890, genero: 'Romance', isbn: '978-85-001-0002-8', disponivel: true },
  { titulo: 'Grande Sertão: Veredas', autor: 'João Guimarães Rosa', editora: 'José Olympio', ano_publicacao: 1956, genero: 'Romance', isbn: '978-85-001-0003-5', disponivel: false },
  { titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', editora: 'Tipografia Nacional', ano_publicacao: 1881, genero: 'Romance', isbn: '978-85-001-0004-2', disponivel: true },
  { titulo: 'A Hora da Estrela', autor: 'Clarice Lispector', editora: 'José Olympio', ano_publicacao: 1977, genero: 'Romance', isbn: '978-85-001-0005-9', disponivel: true },
  { titulo: 'Vidas Secas', autor: 'Graciliano Ramos', editora: 'José Olympio', ano_publicacao: 1938, genero: 'Romance', isbn: '978-85-001-0006-6', disponivel: false },
  { titulo: 'O Senhor dos Anéis', autor: 'J.R.R. Tolkien', editora: 'HarperCollins', ano_publicacao: 1954, genero: 'Fantasia', isbn: '978-85-001-0007-3', disponivel: true },
  { titulo: 'Harry Potter e a Pedra Filosofal', autor: 'J.K. Rowling', editora: 'Rocco', ano_publicacao: 1997, genero: 'Fantasia', isbn: '978-85-001-0008-0', disponivel: true },
];

async function seed() {
  try {
    await connectDatabase();

    // Limpa as coleções
    await Book.deleteMany({});
    await User.deleteMany({});
    console.log('✅ Coleções limpas');

    // Cria usuário admin para vincular aos livros
    const admin = await User.create({
      name: 'Administrador',
      email: 'admin@biblioteca.com',
      password: '123456',
      role: 'admin',
    });
    console.log('✅ Usuário admin criado — email: admin@biblioteca.com | senha: 123456');

    // Vincula o admin a cada livro
    const livrosComUser = livros.map((livro) => ({ ...livro, user: admin._id }));
    await Book.insertMany(livrosComUser);
    console.log(`✅ ${livros.length} livros inseridos com sucesso!`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao popular banco de dados:', error);
    process.exit(1);
  }
}

seed();