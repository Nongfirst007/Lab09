import express from "express";
import path from "path";
import {
  home,
  listBooks,
  searchBooks,
  createBook,
  deleteBookHandler
} from "./controllers/bookController";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public"))); 

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

app.get("/", home);
app.get("/books", listBooks);
app.get("/books/search", searchBooks);
app.post("/books", createBook);

app.post("/books/delete/:bookNo", deleteBookHandler);

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});