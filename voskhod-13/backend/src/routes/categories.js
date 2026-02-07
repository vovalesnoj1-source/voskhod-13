const express = require('express');
const router = express.Router();

// Импортируем маршруты категорий
router.use('/mods', require('./categories/mods'));

// Остальные категории (заглушки)
router.use('/resourcepacks', (req, res) => {
  res.json({ message: 'Resourcepacks category - coming soon' });
});

router.use('/shaders', (req, res) => {
  res.json({ message: 'Shaders category - coming soon' });
});

router.use('/maps', (req, res) => {
  res.json({ message: 'Maps category - coming soon' });
});

router.use('/code', (req, res) => {
  res.json({ message: 'Code generation - coming soon' });
});

router.use('/skins', (req, res) => {
  res.json({ message: 'Skins editor - coming soon' });
});

router.use('/video', (req, res) => {
  res.json({ message: 'Video creation - coming soon' });
});

module.exports = router;
