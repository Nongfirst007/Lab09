import { Request, Response } from "express";
import { readBooks, addBook, deleteBook } from "../services/fileDb";

export function home(req: Request, res: Response) {
  res.render("home");
}

export function listBooks(req: Request, res: Response) {
  const books = readBooks();
  res.render("books", { books });
}

export function deleteBookHandler(req: Request, res: Response) {
  const bookNo = Number(req.params.bookNo);

  deleteBook(bookNo);

  res.redirect("/books");
}

export function searchBooks(req: Request, res: Response) {
  const keyword = String(req.query.name || "").toLowerCase();

  const books = readBooks();
  const filtered = books.filter(book =>
    book.bookName.toLowerCase().includes(keyword)
  );

  res.render("search", { books: filtered });
}

export function createBook(req: Request, res: Response) {
  const bookName = (req.body.bookName || "").trim();

  if (!bookName) {
    return res.status(400).send("bookName is required");
  }

  addBook(bookName);

  res.redirect("/books");
}