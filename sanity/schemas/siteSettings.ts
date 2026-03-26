import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configuración del Sitio',
  type: 'document',
  preview: {
    prepare() {
      return {
        title: 'Configuración del Sitio',
      }
    },
  },
  fields: [
    defineField({
      name: 'phone',
      title: 'Teléfono de contacto',
      description: 'Número de teléfono con prefijo internacional (ej: +34 612 345 678)',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email de contacto',
      description: 'Dirección de email principal de contacto',
      type: 'string',
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram',
      description: 'URL completa del perfil de Instagram (ej: https://instagram.com/johanaosorio)',
      type: 'url',
    }),
    defineField({
      name: 'address',
      title: 'Dirección',
      description: 'Dirección del estudio o lugar de trabajo',
      type: 'string',
    }),
    defineField({
      name: 'city',
      title: 'Ciudad',
      description: 'Ciudad donde trabajas principalmente',
      type: 'string',
      initialValue: 'Barcelona',
    }),
    defineField({
      name: 'calcomUrl',
      title: 'Enlace de reservas (Cal.com)',
      description: 'URL de tu calendario de reservas en Cal.com',
      type: 'url',
    }),
    defineField({
      name: 'whatsappMessage',
      title: 'Mensaje de WhatsApp',
      description: 'Mensaje predefinido que aparecerá al contactar por WhatsApp (en los 3 idiomas)',
      type: 'object',
      fields: [
        defineField({
          name: 'es',
          title: 'Mensaje en español',
          type: 'string',
        }),
        defineField({
          name: 'en',
          title: 'Mensaje en inglés',
          type: 'string',
        }),
        defineField({
          name: 'ca',
          title: 'Mensaje en catalán',
          type: 'string',
        }),
      ],
    }),
  ],
})
