import { type Request, type Response } from "express";
import { Books } from "../types/book.types.js";
import { randomUUID } from "node:crypto";

// Returns all books
const getBooks = (req : Request, res : Response) => {
    return res.status(200).json({
        books : Books
    });
};

// Returns book given id
const getBook = (req : Request, res : Response) => {
    const id = req.params.id;
    const book = Books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message : 'book not found'
        })
    }

    return res.status(200).json({
        book : book
    });
};

// Creates new book
const createBook = (req : Request, res : Response) => {
    let { title, author, publicationYear, genre } = req.body;
    const id = randomUUID();
    
    if (!title || !author || !publicationYear || !genre) {
        return res.status(400).json({
            message : 'Required parameters are incomplete.'
        });
    }

    if (isNaN(publicationYear)) {
        return res.status(400).json({
            message : 'Publication Year should be a number.'
        });
    }

    const book = {
        id,
        title,
        author,
        publicationYear: Number(publicationYear),
        genre
    };

    Books.push(book);

    return res.status(201).json({
        message: 'Book added',
        book,
    });
};

// Full update 
const putBook = (req : Request, res : Response) => {
    let { title, author, publicationYear, genre } = req.body;
    const id = req.params.id;

    if (!title || !author || !publicationYear || !genre) {
        return res.status(400).json({
            message : 'Required parameters are incomplete.'
        });
    }

    if (isNaN(publicationYear)) {
        return res.status(400).json({
            message : 'Publication Year should be a number.'
        });
    }

    let book = Books.find(b => b.id === id)
    
    if (!book) {
        return res.status(404).json({
            message : 'book not found'
        });
    }

    book.title = title;
    book.author = author;
    book.publicationYear = Number(publicationYear);
    book.genre = genre;

    return res.status(200).json({
        message: 'book updated',
        book
    });
};

// Partial update 
const patchBook = (req : Request, res : Response) => {
    let { title, author, publicationYear, genre } = req.body;
    const id = req.params.id;

    if (publicationYear && isNaN(publicationYear)) {
        return res.status(400).json({
            message : 'Publication Year should be a number.'
        });
    }

    let book = Books.find(b => b.id === id)
    
    if (!book) {
        return res.status(404).json({
            message : 'book not found'
        });
    }

    // If properties are undefined it keeps the book property
    book.title = !title ? book.title : title;
    book.author = !author ? book.author : author;
    book.publicationYear = !publicationYear ? book.publicationYear : Number(publicationYear);
    book.genre = !genre ? book.genre : genre;

    return res.status(200).json({
        message: 'book updated',
        book
    });
}

// Delete book 
const deleteBook = (req : Request, res : Response) => {
    const id = req.params.id;

    const bookIndex = Books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({
            message : 'book not found'
        });
    }

    const book = Books.splice(bookIndex, 1);

    return res.sendStatus(204);
}

export {
    getBooks,
    getBook,
    createBook,
    putBook,
    patchBook,
    deleteBook
}