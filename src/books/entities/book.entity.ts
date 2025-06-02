import {
  ApiProperty,
  ApiPropertyOptional,
  ApiResponseProperty,
} from '@nestjs/swagger';
import { randomUUID } from 'node:crypto';
import { CreateBookDto } from '../dto/book.dto';

export class Book {
  @ApiResponseProperty({
    example: 'c8bf5a19-9d0d-4cdf-9c59-91353f7643b6',
  })
  public readonly id: string = randomUUID();

  @ApiProperty({
    example: 'Foundation',
    description: 'The book title',
  })
  public title: string;

  @ApiProperty({
    example: '["Isaac Asimov"]',
    description: 'An array of book authors',
    isArray: true,
  })
  public authors: string[];

  @ApiProperty({
    example: 386,
  })
  public pages: number;

  @ApiPropertyOptional({
    example: 1968,
  })
  public year?: number;

  constructor(bookData: { id?: string } & CreateBookDto) {
    if (bookData.id) {
      this.id = bookData.id;
    }

    this.authors = bookData.authors;
    this.title = bookData.title;
    this.pages = bookData.pages;
    this.year = bookData.year;
  }
}
