const Profile = require('../models/Profile');

exports.getAllProfiles = async (req, res) => {
  try {
    const profiles = await Profile.findAll();
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los perfiles', error });
  }
};

exports.createProfile = async (req, res) => {
  try {
    const newProfile = await Profile.create(req.body);
    res.status(201).json(newProfile);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el perfil', error });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findByPk(req.params.id);
    if (!profile) return res.status(404).json({ message: 'Perfil no encontrado' });
    
    await profile.update(req.body);
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el perfil', error });
  }
};

exports.deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findByPk(req.params.id);
    if (!profile) return res.status(404).json({ message: 'Perfil no encontrado' });

    await profile.destroy();
    res.json({ message: 'Perfil eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el perfil', error });
  }
};