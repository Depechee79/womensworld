import { defineField, defineType } from 'sanity'

export const pressItem = defineType({
  name: 'pressItem',
  title: 'Prensa y Medios',
  type: 'document',
  preview: {
    select: {
      title: 'title',
      publication: 'publication',
      language: 'language',
      media: 'image',
    },
    prepare({ title, publication, language, media }) {
      return {
        title: `${title ?? 'Sin título'} [${(language as string | undefined)?.toUpperCase() ?? '??'}]`,
        subtitle: publication as string | undefined,
        media,
      }
    },
  },
  fields: [
    defineField({
      name: 'title',
      title: 'Título del artículo',
      description: 'Título del artículo o mención tal y como aparece en el medio',
      type: 'string',
      validation: (rule) => rule.required().error('El título es obligatorio'),
    }),
    defineField({
      name: 'publication',
      title: 'Medio de comunicación',
      description: 'Nombre del medio (ej: "Vogue España", "Elle", "La Vanguardia")',
      type: 'string',
      validation: (rule) => rule.required().error('El nombre del medio es obligatorio'),
    }),
    defineField({
      name: 'url',
      title: 'Enlace al artículo',
      description: 'URL completa del artículo online (opcional)',
      type: 'url',
    }),
    defineField({
      name: 'image',
      title: 'Imagen de portada',
      description: 'Captura de pantalla o imagen del artículo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo (accesibilidad)',
          description: 'Describe la imagen del artículo de prensa',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'date',
      title: 'Fecha de publicación',
      description: 'Cuándo se publicó el artículo',
      type: 'date',
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      description: 'Breve resumen del artículo o mención (opcional)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'language',
      title: 'Idioma',
      description: 'Idioma en el que está escrito el artículo',
      type: 'string',
      options: {
        list: [
          { title: 'Español', value: 'es' },
          { title: 'Inglés', value: 'en' },
          { title: 'Catalán', value: 'ca' },
        ],
      },
      validation: (rule) => rule.required().error('El idioma es obligatorio'),
    }),
    defineField({
      name: 'translationOf',
      title: 'Traducción de',
      description:
        'Si este documento es una traducción, selecciona el documento original en español',
      type: 'reference',
      to: [{ type: 'pressItem' }],
      options: {
        filter: 'language == "es"',
      },
    }),
  ],
})
