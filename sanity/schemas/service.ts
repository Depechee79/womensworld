import { defineField, defineType } from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'Servicio',
  type: 'document',
  orderings: [
    {
      title: 'Orden manual',
      name: 'manualOrder',
      by: [{ field: 'orderRank', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      type: 'type',
      language: 'language',
    },
    prepare({ title, type, language }) {
      return {
        title: `${title ?? 'Sin título'} [${(language as string | undefined)?.toUpperCase() ?? '??'}]`,
        subtitle: type as string | undefined,
      }
    },
  },
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre del servicio',
      description: 'Nombre del servicio que ofreces (ej: "Maquillaje de novia", "Prueba nupcial")',
      type: 'string',
      validation: (rule) => rule.required().error('El nombre del servicio es obligatorio'),
    }),
    defineField({
      name: 'slug',
      title: 'URL del servicio',
      description: 'Se genera automáticamente desde el nombre. No cambiar si ya está publicado.',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required().error('El slug es obligatorio'),
    }),
    defineField({
      name: 'type',
      title: 'Tipo de servicio',
      description: 'Categoría del servicio',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Nupcial / Boda', value: 'bridal' },
          { title: 'Fotografía / Sesión', value: 'photography' },
          { title: 'Hotel / Evento', value: 'hotel' },
          { title: 'LED / Especial', value: 'led' },
        ],
      },
      validation: (rule) => rule.required().error('El tipo de servicio es obligatorio'),
    }),
    defineField({
      name: 'description',
      title: 'Descripción del servicio',
      description:
        'Describe el servicio con detalle. Puedes usar negrita, listas, etc.',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'includes',
      title: 'Qué incluye',
      description:
        'Lista de lo que está incluido en el servicio (ej: "Prueba previa", "Maquillaje de novia", "Asistencia durante la ceremonia")',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'priceFrom',
      title: 'Precio desde (€)',
      description: 'Precio mínimo orientativo en euros (opcional)',
      type: 'number',
    }),
    defineField({
      name: 'image',
      title: 'Imagen del servicio',
      description: 'Foto representativa del servicio',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo (accesibilidad)',
          description:
            'Describe la imagen para personas con discapacidad visual',
          type: 'string',
          validation: (rule) => rule.required().error('El texto alternativo es obligatorio'),
        }),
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
      validation: (rule) => rule.required().error('El idioma es obligatorio'),
    }),
    defineField({
      name: 'translationOf',
      title: 'Traducción de',
      description:
        'Si este documento es una traducción, selecciona el documento original en español',
      type: 'reference',
      to: [{ type: 'service' }],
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
