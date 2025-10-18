const Category = require('../models/Category');

// --- FUNCIONES QUE YA TENÍAS ---
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las categorías', error });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const newCategory = await Category.create(req.body);
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la categoría', error });
  }
};

// --- ▼▼▼ AÑADE ESTAS DOS FUNCIONES ▼▼▼ ---
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }
    await category.update(req.body);
    res.json(category);

  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la categoría', error });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }
    await category.destroy();
    res.json({ message: 'Categoría eliminada exitosamente' });

  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la categoría', error });
  }
};