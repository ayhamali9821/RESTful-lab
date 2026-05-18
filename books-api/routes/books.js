import express from "express";
import pgClient from "../db.js";

const bookRoutes = express.Router();


// http://localhost:5000/api/books
// method: GET
bookRoutes.get("/", async (req, res) => {
    const allBooks = await pgClient.query("SELECT * FROM books;");
    res.json(allBooks.rows);
});


// http://localhost:5000/api/books
// method: POST
// {
//   "title": "The Hobbit",
//   "author": "J.R.R. Tolkien",
//   "year": 1937
// }
bookRoutes.post("/", async (req, res) => {
    const { title, author, year } = req.body;

    const result = await pgClient.query(
        "INSERT INTO books (title, author, year) VALUES ($1, $2, $3) RETURNING *",
        [title, author, year]
    );

    res.json(result.rows);
});


// http://localhost:5000/api/books/1
// method: GET
bookRoutes.get("/:id", async (req, res) => {
    try {
        const result = await pgClient.query(
            "SELECT * FROM books WHERE id = $1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});


// http://localhost:5000/api/books/1
// method: PUT
bookRoutes.put("/:id", async (req, res) => {
    try {
        const { title, author, year } = req.body;

        const result = await pgClient.query(
            "UPDATE books SET title = $1, author = $2, year = $3 WHERE id = $4 RETURNING *",
            [title, author, year, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});


// http://localhost:5000/api/books/1
// method: DELETE
bookRoutes.delete("/:id", async (req, res) => {
    try {
        const result = await pgClient.query(
            "DELETE FROM books WHERE id = $1 RETURNING *",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book deleted", book: result.rows[0] });

    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});


export default bookRoutes;