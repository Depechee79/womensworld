import { defineField, defineType } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonio',
  type: 'document',
  preview: {
    select: {
      title: 'name',
      serviceType: 'serviceType',
      language: 'language',
      media: 'photo',
    },
    prepare({ title, serviceType, language, media }) {
      return {
        title: `${title ?? 'Sin nombre'} [${(language as string | undefined)?.toUpperCase() ?? '??'}]`,
        subtitle: serviceType as string | undefined,
        media,
      }
    },
  },
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre de la clienta',
      description: 'Nombre de la persona que da el testimonio (ej: "María García")',
      type: 'string',
      validation: (rule) => rule.required().error('El nombre es obligatorio'),
    }),
    defineField({
      name: 'text',
      title: 'Testimonio',
      description: 'El texto del testimonio tal y como lo escribió la clienta',
      type: 'text',
      rows: 4,
      validation: (rule) =>
        rule
          .required()
          .min(20)
          .error('El testimonio debe tener al menos 20 caracteres'),
    }),
    defineField({
      name: 'serviceType',
      title: 'Tipo de servicio',
      description: 'Qué servicio recibió esta clienta',
      type: 'string',
      options: {
        list: [
          { title: 'Nupcial / Boda', value: 'bridal' },
          { title: 'Fotografía / Sesión', value: 'photography' },
          { title: 'Hotel / Evento', value: 'hotel' },
          { title: 'LED / Especial', value: 'led' },
        ],
      },
    }),
    defineField({
      name: 'rating',
      title: 'Valoración (1-5 estrellas)',
      description: 'Puntuación que dio la clienta (1 = mínimo, 5 = máximo)',
      type: 'number',
      validation: (rule) =>
        rule.min(1).max(5).integer().error('La valoración debe ser un número entre 1 y 5'),
    }),
    defineField({
      name: 'photo',
      title: 'Foto de la clienta',
      description: 'Foto de perfil de la clienta (opcional)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'language',
      title: 'Idioma',
      description: 'Idioma en el que está escrito el testimonio',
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
  ],
})
