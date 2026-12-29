import express from 'express';
import { type Request, type Response } from 'express';

import bookRoutes from './routes/book.routes.js';

const PORT : number = 5000;

const app = express();

app.use(express.json());

app.get('/api/health', (req : Request, res : Response) => {
    return res.status(200).json({
        status: 200,
        health: 'ok'
    })
});

app.use('/api/books', bookRoutes);

app.listen(PORT, ()=> {
    console.log('REST-API is running.')
});