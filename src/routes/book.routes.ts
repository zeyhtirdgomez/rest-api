import express from 'express';
import { getBooks, getBook, createBook, putBook, patchBook, deleteBook } from '../controllers/book.controller.js';

const bookRoutes = express.Router();

bookRoutes.get('/', getBooks);
bookRoutes.get('/:id', getBook);
bookRoutes.post('/', createBook);
bookRoutes.put('/:id', putBook);
bookRoutes.patch('/:id', patchBook);
bookRoutes.delete('/:id', deleteBook);

export default bookRoutes;