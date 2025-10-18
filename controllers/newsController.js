const News = require('../models/News');

exports.getAllNews = async (req, res) => {
  try {
    const news = await News.findAll();
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las noticias', error });
  }
};

exports.createNews = async (req, res) => {
  try {
    const newNews = await News.create(req.body);
    res.status(201).json(newNews);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la noticia', error });
  }
};

exports.updateNews = async (req, res) => {
  try {
    const newsItem = await News.findByPk(req.params.id);
    if (!newsItem) {
      return res.status(404).json({ message: 'Noticia no encontrada' });
    }
    await newsItem.update(req.body);
    res.json(newsItem);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la noticia', error });
  }
};

exports.deleteNews = async (req, res) => {
  try {
    const newsItem = await News.findByPk(req.params.id);
    if (!newsItem) {
      return res.status(404).json({ message: 'Noticia no encontrada' });
    }
    await newsItem.destroy();
    res.json({ message: 'Noticia eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la noticia', error });
  }
};