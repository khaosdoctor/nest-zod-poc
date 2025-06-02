import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

const createBookSchema = z.object({
  title: z.string().describe('The book title zod'),
  authors: z.array(z.string()).describe('A list of authors'),
  pages: z.coerce.number().positive().min(1).describe('Number of pages'),
  year: z.coerce.number().positive().min(1).optional().describe('Publish year'),
});
export class CreateBookDto extends createZodDto(createBookSchema) {}

const updateBookSchema = createBookSchema.partial();
export class UpdateBookDto extends createZodDto(updateBookSchema) {}
