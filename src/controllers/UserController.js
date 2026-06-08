const User = require('../models/User');

// POST /api/users - Cadastrar novo usuário
async function createUser(req, res) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Nome, e-mail e senha são obrigatórios' });
    }

    const emailAlreadyExists = await User.findOne({ email });
    if (emailAlreadyExists) {
      return res.status(400).json({ success: false, message: 'E-mail já cadastrado' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'usuário',
    });

    return res.status(201).json({
      success: true,
      message: 'Usuário cadastrado com sucesso',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Erro ao cadastrar usuário', error: error.message });
  }
}

// GET /api/users - Listar todos os usuários
async function listUsers(req, res) {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Erro ao listar usuários', error: error.message });
  }
}

module.exports = { createUser, listUsers };