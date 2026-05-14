import z from 'zod';

import { EMPTY_NEWS_CONTENT } from '@/components/news-editor';
import { extractTiptapText } from '@/utils/tiptap-text.util';

const tiptapContentSchema = z
  .record(z.string(), z.unknown())
  .refine((value) => extractTiptapText(value).trim().length > 0, {
    message: 'Добавьте текст новости',
  });

export const newsFormSchema = z
  .object({
    title: z
      .string('Введите заголовок новости')
      .trim()
      .min(1, 'Заголовок не может быть пустым')
      .max(160, 'Заголовок не может быть длиннее 160 символов'),
    summary: z
      .string('Введите краткое описание')
      .trim()
      .min(1, 'Введите краткое описание')
      .max(500, 'Краткое описание не может быть длиннее 500 символов'),
    tags: z.array(z.string()).default([]),
    content: tiptapContentSchema.default(EMPTY_NEWS_CONTENT),
  })
  .transform((data) => ({
    ...data,
    tags: data.tags.map((tag) => tag.trim()).filter(Boolean),
  }));

export type NewsFormSchema = z.infer<typeof newsFormSchema>;
export type NewsFormInputSchema = z.input<typeof newsFormSchema>;
