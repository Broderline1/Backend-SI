import User from '../models/users.model.js';

// Obtener todos los usuarios (protegido)
export const getAllUsers = async (req, res) => {
	try {
		const users = await User.findAll({ attributes: { exclude: ['password'] } });
		res.status(200).json(users);
	} catch (error) {
		res.status(500).json({ msg: 'Error al obtener usuarios', error });
	}
};
