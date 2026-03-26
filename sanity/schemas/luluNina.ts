import { defineField, defineType } from 'sanity'

export const luluNina = defineType({
  name: 'luluNina',
  title: 'Lulu Nina',
  type: 'document',
  preview: {
    select: {
      language: 'language',
    },
    prepare({ language }) {
      return {
        title: `Lulu Nina [${(language as string | undefined)?.toUpperCase() ?? '??'}]`,
      }
    },
  },
  fields: [
    defineField({
      name: 'bio',
      title: 'Biografía',
      description: 'Texto de presentación de Lulu Nina. Puedes usar negrita, listas, etc.',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'photos',
      title: 'Fotos',
      description: 'Galería de fotos de Lulu Nina',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Texto alternativo (accesibilidad)',
              description: 'Describe la foto para personas con discapacidad visual',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'appearances',
      title: 'Apariciones y colaboraciones',
      description: 'Apariciones en medios, colaboraciones o menciones destacadas',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Título',
              description: 'Nombre de la aparición o colaboración',
              type: 'string',
            }),
            defineField({
              name: 'publication',
              title: 'Publicación / Medio',
              description: 'Nombre del medio o publicación',
              type: 'string',
            }),
            defineField({
              name: 'url',
              title: 'Enlace',
              description: 'URL de la aparición (opcional)',
              type: 'url',
            }),
            defineField({
              name: 'image',
              title: 'Imagen',
              description: 'Imagen de la aparición (opcional)',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'publication',
              media: 'image',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'language',
      title: 'Idioma',
      description: 'Idioma en el que está escrito este contenido',
      type: 'string',
      options: {
        list: [
          { title: 'Español', value: 'es' },
          { title: 'Inglés', value: 'en' },
          { title: 'Catalán', value: 'ca' },
        ],
      },
    }),
    defineField({
      name: 'translationOf',
      title: 'Traducción de',
      description:
        'Si este documento es una traducción, selecciona el documento original en español',
      type: 'reference',
      to: [{ type: 'luluNina' }],
      options: {
        filter: 'language == "es"',
      },
    }),
  ],
})
