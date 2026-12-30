import { type Request, type Response } from "express";
import { Books, type BookInput } from "../types/book.types.js";
import { randomUUID } from "node:crypto";

// Returns all books
const getBooks = (req : Request, res : Response) => {
    return res.status(200).json({
        books : Books
    });
};

// Returns book given id
const getBook = (req : Request<{id : string}, {}>, res : Response) => {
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
const createBook = (req : Request<{}, {}, BookInput>, res : Response) => {
    let { title, author, publicationYear, genre } = req.body;
    const id = randomUUID();
    
    if (!title || !author || !publicationYear || !genre) {
        return res.status(400).json({
            message : 'Required parameters are incomplete.'
        });
    }

    title = String(title);
    author = String(author);
    genre = String(genre);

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
const putBook = (req : Request<{id : string}, {}, BookInput>, res : Response) => {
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

    book.title = String(title);
    book.author = String(author);
    book.publicationYear = Number(publicationYear);
    book.genre = String(genre);

    return res.status(200).json({
        message: 'book updated',
        book
    });
};

// Partial update 
const patchBook = (req : Request<{id : string}, {}, Partial<BookInput>>, res : Response) => {
    let { title, author, publicationYear, genre } = req.body;
    const id = req.params.id;

    if (publicationYear && (isNaN(publicationYear) || Number(publicationYear) < 0)) {
        return res.status(400).json({
            message : 'Publication Year should be a valid year.'
        });
    }

    let book = Books.find(b => b.id === id)
    
    if (!book) {
        return res.status(404).json({
            message : 'book not found'
        });
    }

    book.title = title === undefined ? book.title : String(title);
    book.author = author === undefined ? book.author : String(author);
    book.publicationYear = publicationYear === undefined ? book.publicationYear : Number(publicationYear);
    book.genre = genre === undefined ? book.genre : String(genre);
    
    if (book.title === "" || book.author === "" || book.publicationYear < 0 || book.genre === "") {
        return res.status(400).json({
            message : 'invalid inputs.'    
        });
    }

    return res.status(200).json({
        message: 'book updated',
        book
    });
}

// Delete book 
const deleteBook = (req : Request<{id : string}, {}>, res : Response) => {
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