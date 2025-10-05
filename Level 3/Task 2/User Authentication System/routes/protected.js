const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const checkRole = require('../middleware/role');
const User = require('../models/User');

router.get('/protected', auth, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json({ message: 'This is protected data', user });
});

router.get('/admin', auth, checkRole('admin'), (req, res) => {
  res.json({ message: 'Admin content' });
});

module.exports = router;
