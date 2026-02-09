const express = require('express')
const Order = require('../models/Order')
const Cart = require('../models/Cart')
const auth = require('../middleware/auth')

const router = express.Router()

router.post('/checkout', auth, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id }).populate('items')

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' })
        }
        const totalAmount = cart.items.reduce((sum, item) => sum + item.price, 0)
        const order = new Order({
            userId: req.user._id,
            items: cart.items.map(item => item._id),
            totalAmount,
            status: 'SUCCESS',
        })
        await order.save()
        cart.items = []
        await cart.save()

        res.json({ message: 'Order placed successfully', order })
    } catch (error) {
        console.log('Checkout error:', error)
        res.status(500).json({
            message: 'Order failed',
            error: error.message
        })
    }
})

router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id }).populate('items');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }
})

module.exports = router