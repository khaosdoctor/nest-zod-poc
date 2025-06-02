import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto, UpdateBookDto } from './dto/book.dto';
import { Book } from './entities/book.entity';

const bookDB: Map<string, Book> = new Map();

@Injectable()
export class BooksService {
  create(createBookDto: CreateBookDto) {
    const book = new Book(createBookDto);
    bookDB.set(book.id, book);
    return book;
  }

  findAll(): Book[] {
    return bookDB.values().toArray();
  }

  findOne(id: string): Book {
    const book = bookDB.get(id);
    if (!book)
      throw new NotFoundException(
        { id, message: 'Not Found' },
        { description: 'Book not found' },
      );
    return book;
  }

  update(id: string, updateBookDto: UpdateBookDto) {
    const currentBook = bookDB.get(id);
    if (!currentBook) {
      throw new NotFoundException(
        { id },
        { description: 'Could not find book' },
      );
    }

    const newBook = new Book({ ...currentBook, ...updateBookDto, id });
    bookDB.set(id, newBook);
    return newBook;
  }

  remove(id: string) {
    bookDB.delete(id);
  }
}
