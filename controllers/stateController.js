const State = require('../models/State');

exports.getAllStates = async (req, res) => {
  try {
    const states = await State.findAll();
    res.json(states);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los estados', error });
  }
};

exports.createState = async (req, res) => {
  try {
    const newState = await State.create(req.body);
    res.status(201).json(newState);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el estado', error });
  }
};

// --- ▼▼▼ AÑADE ESTAS DOS FUNCIONES ▼▼▼ ---
exports.updateState = async (req, res) => {
  try {
    const state = await State.findByPk(req.params.id);
    if (!state) {
      return res.status(404).json({ message: 'Estado no encontrado' });
    }
    await state.update(req.body);
    res.json(state);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el estado', error });
  }
};

exports.deleteState = async (req, res) => {
  try {
    const state = await State.findByPk(req.params.id);
    if (!state) {
      return res.status(404).json({ message: 'Estado no encontrado' });
    }
    await state.destroy();
    res.json({ message: 'Estado eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el estado', error });
  }
};