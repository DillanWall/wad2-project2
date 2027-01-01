import dotenv from 'dotenv';
import express from 'express';
import ordersRouter from './api/orders'

dotenv.config();

const app = express();

const port = process.env.PORT;

app.use(express.static('public'));

app.use(express.json());

app.use('/api/orders', ordersRouter)

app.listen(port, () => {
    console.info(`Server running at ${port}`);
});