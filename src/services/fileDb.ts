import fs from "fs";
import path from "path";
import { Book } from "../models/Book";

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  // TODO 1
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    fs.writeFileSync(dbPath, JSON.stringify({ books: [] }, null, 2));
  }

  const text = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(text);
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  return readDb().books; // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  // - find max bookNo
  // - create newBook { bookNo: max+1, bookName }
  // - push, write db
  // - return newBook
  const db = readDb();  // TODO 4

  const maxNo = db.books.reduce(
    (max, b) => Math.max(max, b.bookNo),
    0
  );

  const newBook: Book = {
    bookNo: maxNo + 1,
    bookName
  };

  db.books.push(newBook);
  writeDb(db);

  return newBook;
}

/////////////////////////////// C H A L L E N G E ///////////////////////////////////
export function deleteBook(bookNo: number): boolean {

  const db = readDb(); // อ่าน DB ล่าสุด

  // กรองหนังสือที่ไม่ใช่เล่มที่จะลบ
  const newBooks = db.books.filter(
    b => b.bookNo !== bookNo
  );

  // ถ้าจำนวนเท่าเดิม → แปลว่าไม่เจอ
  if (newBooks.length === db.books.length) {
    return false;
  }

  db.books = newBooks;

  writeDb(db); // เขียนกลับ

  return true;
}


