const express = require('express');
const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
    try {
        const { itemId } = req.body;

        if (!itemId) {
            return res.status(400).json({ message: 'itemId is required' });
        }

        if (!mongoose.Types.ObjectId.isValid(itemId)) {
            return res.status(400).json({ message: 'Invalid itemId' });
        }

        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            cart = new Cart({
                userId: req.user._id,
                items: []
            });
        }

        if (!cart.items.includes(itemId)) {
            cart.items.push(itemId);
        }

        await cart.save();

        res.json({
            message: 'Item added to cart',
            cart
        });
    } catch (error) {
        console.error('Add to cart error:', error.message);
        res.status(500).json({
            message: 'Error adding to cart',
            error: error.message
        });
    }
});

router.get('/', auth, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id })
            .populate('items');
        res.json(cart);
    } catch (error) {
        res.status(500).send('Error fetching cart');
    }
});

module.exports = router;
