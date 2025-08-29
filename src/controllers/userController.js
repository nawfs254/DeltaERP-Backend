const User = require('../models/userModel');

exports.getAllUsers = async (req, res) => {
    try {
        const result = await User.getAll();
        res.json(result.recordset || result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getUserById = async (req, res) => {
    const { userId } = req.params;
    try {
        const result = await User.getById(userId);
        if (result.recordset && result.recordset.length === 0) return res.status(404).json({ error: 'User not found' });
        res.json(result.recordset ? result.recordset[0] : result[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createUser = async (req, res) => {
    try {
        await User.create(req.body);
        res.status(201).json({ message: 'User created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateUser = async (req, res) => {
    const { userId } = req.params;
    try {
        await User.update(userId, req.body);
        res.json({ message: 'User updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteUser = async (req, res) => {
    const { userId } = req.params;
    try {
        await User.delete(userId);
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.deleteAllUser = async (req, res) => {
    try {
        await User.deleteAll();
        res.json({ message: 'All User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
