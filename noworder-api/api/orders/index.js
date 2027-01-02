import express from 'express';
import Order from './orderModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get a user's orders
router.get('/', async (req, res) => {
    console.log(req.user);
    const orders = await Order.find({ userId: `${req.user._id}` });
    res.status(200).json(orders);
});

// Get a user's orders
router.get('/user/:uid', async (req, res) => {
    const orders = await Order.find({ userId: `${req.params.uid}` });
    res.status(200).json(orders);
});

// create an order
router.post('/', asyncHandler(async (req, res) => {
    const newOrder = req.body;
    newOrder.userId = req.user._id;
    const order = await Order(newOrder).save();
    res.status(201).json(order);
}));

// Update order
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Order.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'Order Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Order' });
    }
});

// Delete order
router.delete('/:id', async (req, res) => {
    const result = await Order.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Order' });
    }
});

export default router;