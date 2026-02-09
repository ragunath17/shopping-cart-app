const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { username, password } = req.body;

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            password: hashedPassword
        });

        await user.save();
        res.send('User created successfully');
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error creating user',
            error: error.message
        });
    }
});


router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).send('Invalid username/password');
        }

        if (user.token) {
            return res.status(403).send('You cannot login on another device.');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).send('Invalid username/password');
        }

        const token = jwt.sign(
            { _id: user._id },
            process.env.JWT_SECRET
        );

        user.token = token;
        await user.save();

        res.send({ token });
    } catch (error) {
        res.status(500).send('Login failed');
    }
});


router.post('/logout', auth, async (req, res) => {
    try {
        req.user.token = null;
        await req.user.save();
        res.json({ message: 'Logout successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Logout failed' });
    }
});

module.exports = router;
