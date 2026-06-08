// Middleware de validação de campos obrigatórios para livro
const validateBook = (req, res, next) => {
  const { titulo, autor } = req.body;

  if (!titulo || titulo.trim() === '') {
    return res.status(400).json({ success: false, message: 'O título do livro é obrigatório' });
  }

  if (!autor || autor.trim() === '') {
    return res.status(400).json({ success: false, message: 'O autor do livro é obrigatório' });
  }

  if (req.body.ano_publicacao) {
    const ano = parseInt(req.body.ano_publicacao);
    const anoAtual = new Date().getFullYear();
    if (isNaN(ano) || ano < 1000 || ano > anoAtual) {
      return res.status(400).json({ success: false, message: `Ano de publicação inválido. Use um ano entre 1000 e ${anoAtual}` });
    }
  }

  next();
};

module.exports = { validateBook };
