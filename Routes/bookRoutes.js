const express = require("express");
const Book = require("../models/Book");

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
    res.send("BOOK ROUTES WORKING");
});

// Add book
router.post("/", async (req, res) => {
    const book = new Book(req.body);
    await book.save();
    res.json({ message: "Book added successfully" });
});

// Get all books
router.get("/", async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

module.exports = router;
