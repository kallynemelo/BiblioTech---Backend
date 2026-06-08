const express = require('express');
const router = express.Router();
const bookRoutes = require('./bookRoutes');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.use('/auth', authRoutes);
router.use('/books', bookRoutes);
router.use('/users', authMiddleware, roleMiddleware(['admin']), userRoutes);

// Rota de health check
router.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API Biblioteca funcionando!', timestamp: new Date() });
});

module.exports = router;