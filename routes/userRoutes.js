const express = require('express');
const router = express.Router();
const c = require('../controllers/userController');

router.get('/items', c.getUsers);
router.get('/items/:id', c.getUserById);
router.post('/items', c.createUser);
router.put('/items/:id', c.updateUser);
router.delete('/items/:id', c.deleteUser);
router.get('/filter', c.filterUsers);

module.exports = router;