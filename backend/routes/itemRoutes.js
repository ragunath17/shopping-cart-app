const express = require('express');
const Item = require('../models/Item');

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { name, price } = req.body;

        const item = new Item({ name, price });
        await item.save();

        res.send('Item created successfully');
    } catch (error) {
        res.status(500).send('Error creating item');
    }
});

router.get('/', async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    } catch (error) {
        res.status(500).send('Error fetching items');
    }
});

module.exports = router;
