import { defineField, defineType } from 'sanity'

export const portfolio = defineType({
  name: 'portfolio',
  title: 'Portfolio',
  type: 'document',
  orderings: [
    {
      title: 'Orden manual',
      name: 'manualOrder',
      by: [{ field: 'orderRank', direction: 'asc' }],
    },
    {
      title: 'Fecha (más reciente primero)',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      language: 'language',
      media: 'images.0',
    },
    prepare({ title, category, language, media }) {
      return {
        title: `${title ?? 'Sin título'} [${(language as string | undefined)?.toUpperCase() ?? '??'}]`,
        subtitle: category as string | undefined,
        media,
      }
    },
  },
  fields: [
    defineField({
      name: 'title',
      title: 'Título del trabajo',
      description: 'Nombre del trabajo o proyecto (ej: "Boda en Sitges", "Editorial Vogue")',
      type: 'string',
      validation: (rule) =>
        rule.required().min(3).max(100).error('El título debe tener entre 3 y 100 caracteres'),
    }),
    defineField({
      name: 'slug',
      title: 'URL del trabajo',
      description: 'Se genera automáticamente desde el título. No cambiar si ya está publicado.',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required().error('El slug es obligatorio'),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      description: 'Tipo de trabajo realizado',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Nupcial / Boda', value: 'bridal' },
          { title: 'Editorial / Revista', value: 'editorial' },
          { title: 'Moda / Fashion', value: 'fashion' },
          { title: 'Hotel / Evento', value: 'hotel' },
        ],
      },
      validation: (rule) => rule.required().error('La categoría es obligatoria'),
    }),
    defineField({
      name: 'images',
      title: 'Imágenes del trabajo',
      description: 'Añade al menos una foto. La primera será la imagen de portada.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Texto alternativo (accesibilidad)',
              description:
                'Describe la imagen para personas con discapacidad visual (ej: "Maquillaje de novia, ojos ahumados, piel luminosa")',
              type: 'string',
              validation: (rule) =>
                rule
                  .required()
                  .min(10)
                  .max(200)
                  .error('El texto alternativo debe tener entre 10 y 200 caracteres'),
            }),
          ],
        },
      ],
      validation: (rule) =>
        rule.required().min(1).error('Añade al menos una imagen al trabajo'),
    }),
    defineField({
      name: 'client',
      title: 'Cliente',
      description: 'Nombre de la cliente o la novia (opcional)',
      type: 'string',
    }),
    defineField({
      name: 'photographer',
      title: 'Fotógrafo/a',
      description: 'Nombre del fotógrafo o fotógrafa (para dar crédito)',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      description: 'Breve descripción del trabajo, técnicas usadas, contexto (opcional)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Fecha de publicación',
      description: 'Fecha en que se realizó o publicó el trabajo',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'featured',
      title: '¿Trabajo destacado?',
      description: 'Activa esta opción para mostrar este trabajo en la página principal',
      type: 'boolean',
      initialValue: false,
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
      validation: (rule) => rule.required().error('El idioma es obligatorio'),
    }),
    defineField({
      name: 'translationOf',
      title: 'Traducción de',
      description:
        'Si este documento es una traducción, selecciona el documento original en español',
      type: 'reference',
      to: [{ type: 'portfolio' }],
      options: {
        filter: 'language == "es"',
      },
    }),
    defineField({
      name: 'orderRank',
      title: 'Orden manual',
      type: 'string',
      hidden: true,
    }),
  ],
})
