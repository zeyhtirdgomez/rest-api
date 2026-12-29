# REST API

A small TypeScript and Express REST API for managing an in-memory book collection.

## Features

- Create, read, update, and delete books
- Full updates with `PUT` and partial updates with `PATCH`
- JSON request and response bodies
- Health check endpoint
- UUIDs generated for newly created books

## Requirements

- Node.js
- npm

## Getting started

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd rest-api
npm install
```

Start the development server:

```bash
npm run dev
```

The API listens on `http://localhost:5000`.

## API

### Health

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check that the API is running |

Example response:

```json
{
  "status": 200,
  "health": "ok"
}
```

### Books

| Method | Endpoint | Description | Success status |
| --- | --- | --- | --- |
| `GET` | `/api/books` | List all books | `200` |
| `GET` | `/api/books/:id` | Get a book by ID | `200` |
| `POST` | `/api/books` | Create a book | `201` |
| `PUT` | `/api/books/:id` | Fully update a book | `200` |
| `PATCH` | `/api/books/:id` | Partially update a book | `200` |
| `DELETE` | `/api/books/:id` | Delete a book | `204` |

The book model has the following fields:

```json
{
  "id": "c87ccf54-8537-4e9c-ae8b-75f45b0432b9",
  "title": "The Woman Who Had Two Navels",
  "author": "Nick Joaquin",
  "publicationYear": 1961,
  "genre": "Fiction"
}
```

The `id` field is read-only and is generated automatically when a book is created. It is not required in request bodies.

### Create a book

```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Noli Me Tangere",
    "author": "Jose Rizal",
    "publicationYear": 1887,
    "genre": "Fiction"
  }'
```

For `POST` and `PUT`, `title`, `author`, `publicationYear`, and `genre` are required. `publicationYear` must be numeric. For `PATCH`, include only the fields you want to change.

### Get all books

```bash
curl http://localhost:5000/api/books
```

### Update a book

```bash
curl -X PATCH http://localhost:5000/api/books/<book-id> \
  -H "Content-Type: application/json" \
  -d '{"genre": "Classic"}'
```

### Delete a book

```bash
curl -X DELETE http://localhost:5000/api/books/<book-id>
```

## Error responses

Missing resources return `404` with a JSON message. Invalid or incomplete request data returns `400`; a missing or invalid route may also use Express's default response.

## Data storage

Books are stored in memory. Changes are lost when the server restarts, and the API is intended as a local demonstration rather than a production data store.

## Project structure

```text
src/
  server.ts                 Express app and server startup
  controllers/book.controller.ts
  routes/book.routes.ts
  types/book.types.ts       Book model and initial in-memory data
```
