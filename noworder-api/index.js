import dotenv from 'dotenv';
import express from 'express';
import ordersRouter from './api/orders';
import './db';
import cors from 'cors';
import usersRouter from './api/users';
import authenticate from './authenticate';

dotenv.config();

const errHandler = (err, req, res, next) => {
    if (process.env.NODE_ENV === 'production') {
        return res.status(500).send(`Something went wrong!`);
    }
    res.status(500).send(`Error caught. Details: ${err.stack} `);
};

const app = express();

const port = process.env.PORT;

app.use(cors());

app.use(express.static('public'));

app.use(express.json());

app.use('/api/orders', authenticate, ordersRouter)

app.use('/api/users', usersRouter);

app.use(errHandler);

app.listen(port, () => {
    console.info(`Server running at ${port}`);
});