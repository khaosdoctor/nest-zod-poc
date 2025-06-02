import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Res,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { Response } from 'express';
import { BooksService } from './books.service';
import { CreateBookDto, UpdateBookDto } from './dto/book.dto';
import { Book } from './entities/book.entity';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @ApiCreatedResponse({
    description: 'The newly created book',
    type: Book,
  })
  @HttpCode(201)
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  @ApiOkResponse({
    description: 'All books',
    type: [Book],
  })
  findAll(@Res() res: Response) {
    return res.json(this.booksService.findAll());
  }

  @Get(':id')
  @ApiOkResponse({
    description: 'One book',
    type: Book,
  })
  @ApiNotFoundResponse({
    description: 'Book not found',
    schema: {
      properties: { id: { type: 'string' }, message: { type: 'string' } },
    },
  })
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(id);
  }

  @Patch(':id')
  @ApiOkResponse({
    description: 'Updates a book or errors',
    type: Book,
  })
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse({
    description: 'Deletes a book',
  })
  remove(@Param('id') id: string) {
    return this.booksService.remove(id);
  }
}
