const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET all users
router.get('/', userController.getAllUsers);
// GET user by businessId and userId
// GET user by userId
router.get('/:userId', userController.getUserById);
// POST create user
router.post('/', userController.createUser);
// PUT update user
router.put('/:userId', userController.updateUser);
// PATCH update user
router.patch('/:userId', userController.updateUser);
// DELETE user
router.delete('/:userId', userController.deleteUser);
//Delete all users
router.delete('/', userController.deleteAllUser);

module.exports = router;
