const express = require('express');
const router = express.Router();

// Прямо здесь реализуем функцию
router.get('/info', (req, res) => {
  const paintings = require('../data/paintingsData');
  
  res.json({
    success: true,
    galleryName: "Picture Gallery",
    totalPaintings: paintings.length,
    description: "Коллекция известных картин",
    featuredCount: paintings.filter(p => p.isFeatured).length
  });
});

module.exports = router;