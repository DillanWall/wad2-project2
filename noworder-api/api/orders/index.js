import express from 'express';
import { ordersData } from './ordersData';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Get all orders
router.get('/', (req, res) => {
    res.json(ordersData);
});

// Get order details
router.get('/:id', (req, res) => {
    const { id } = req.params
    const order = ordersData.orders.find(order => order.id === id);
    if (!order) {
        return res.status(404).json({ status: 404, message: 'Order not found' });
    }
    return res.status(200).json(order);
});

//Add an order
router.post('/', (req, res) => {
    const { dish, table, customer, notes, done } = req.body;
    const newOrder = {
        id: uuidv4(),
        dish,
        table,
        customer,
        notes,
        done
    };
    ordersData.orders.push(newOrder);
    res.status(201).json(newOrder);
    ordersData.total_results++;
});

//Update an existing order
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const orderIndex = ordersData.orders.findIndex(order => order.id === id);
    if (orderIndex === -1) {
        return res.status(404).json({ status: 404, message: 'Order not found' });
    }
    const updatedOrder = { ...ordersData.orders[orderIndex], ...req.body, id: id };
    ordersData.orders[orderIndex] = updatedOrder;
    res.json(updatedOrder);
});

//Delete an order
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const orderIndex = ordersData.orders.findIndex(order => order.id === id);

    if (orderIndex === -1) return res.status(404).json({ status: 404, message: 'Order not found' });

    ordersData.orders.splice(orderIndex, 1);
    res.status(204).send();
    ordersData.total_results--;
});

export default router;