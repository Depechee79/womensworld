import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenido')
    .items([
      S.listItem()
        .title('Configuración del Sitio')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      S.documentTypeListItem('portfolio').title('Portfolio'),
      S.documentTypeListItem('service').title('Servicios'),
      S.documentTypeListItem('testimonial').title('Testimonios'),
      S.documentTypeListItem('pressItem').title('Prensa y Medios'),
      S.divider(),
      S.documentTypeListItem('luluNina').title('Lulu Nina'),
    ])
