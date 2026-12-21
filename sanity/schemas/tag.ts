import { defineField, defineType } from 'sanity';
import { localeOptions } from '../locales';

export default defineType({
  name: 'tag',
  title: 'Tag',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Default name',
      type: 'string',
      validation: (r) => r.required().regex(/\S/),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'translations',
      type: 'object',
      fields: localeOptions.map(({ title, value }) =>
        defineField({ name: value, title, type: 'string', validation: (r) => r.regex(/\S/) }),
      ),
    }),
    defineField({
      name: 'active',
      title: 'Available for selection',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'slug.current' } },
});

export const tagFields = [
  defineField({
    name: 'tagRefs',
    title: 'Tags',
    type: 'array',
    description:
      'Select a tag or create and publish one in Tags. The first tag appears on blog cards.',
    of: [{ type: 'reference', to: [{ type: 'tag' }], options: { filter: 'active != false' } }],
    validation: (r) => r.unique(),
  }),
  defineField({ name: 'tagsMigrated', type: 'boolean', hidden: true }),
  defineField({
    name: 'tags',
    title: 'Legacy tags',
    type: 'array',
    of: [{ type: 'string' }],
    readOnly: true,
    hidden: ({ document }) => !!document?.tagsMigrated || !document?.tags,
  }),
];
