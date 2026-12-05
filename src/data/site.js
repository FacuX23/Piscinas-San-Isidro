// ─────────────────────────────────────────────────────────────
// TODO antes de entregar al cliente: reemplazar los datos de ejemplo
// (teléfono, mail, dirección, proyectos, testimonios y fotos).
// Todo el contenido del sitio sale de este archivo y de images.js.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'San Isidro Piscinas',
  // Dominio final sin barra al final. Al cambiarlo y correr `npm run build`, se actualizan solos
  // canonical, Open Graph, Schema JSON-LD, robots.txt y sitemap.xml.
  url: 'https://sanisidropiscinas.com.ar',
  whatsapp: '5491155550123', // formato internacional, sin + ni espacios
  whatsappLabel: '+54 9 11 5555-0123',
  phone: '+5412345678910',
  phoneLabel: '+54 12 3456-7890',
  email: 'hola@correo-contacto.com.ar',
  address: 'Av. Centenario 1234, San Isidro, Buenos Aires',
  streetAddress: 'Av. Centenario 1234',
  locality: 'San Isidro',
  region: 'Provincia de Buenos Aires',
  postalCode: 'B1642',
  country: 'AR',
  geo: { latitude: -34.4708, longitude: -58.5286 },
  areasServed: [
    'San Isidro',
    'Martínez',
    'Acassuso',
    'Beccar',
    'Vicente López',
    'Olivos',
    'Tigre',
    'Nordelta',
    'San Fernando',
    'Pilar',
    'Escobar',
  ],
  hours: ['Lunes a viernes de 9 a 18', 'Sábados de 9 a 13'],
  mapQuery: 'San Isidro, Buenos Aires, Argentina',
  instagram: '#',
  facebook: '#',
  year: new Date().getFullYear(),
}

export const waLink = (text = 'Hola, quiero pedir un presupuesto para una pileta.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const NAV_LINKS = [
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proceso', label: 'Cómo trabajamos' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
]

export const MARQUEE_ITEMS = [
  'Hormigón proyectado',
  'Venecitas',
  'Fibra de vidrio',
  'Borde infinito',
  'Cloración salina',
  'Bombas de calor',
  'Iluminación LED',
  'Cobertores',
  'Automatización',
]

export const PROCESS = [
  {
    icon: 'Ruler',
    photo: 'procesoVisita',
    alt: 'Planos de pileta, medidor láser y muestras de venecitas y travertino sobre mesa de patio frente al jardín',
    title: 'Visita y medición',
    text: 'Vamos a tu casa, medimos el terreno, revisamos el suelo y charlamos cómo querés usar la pileta. Después te pasamos un presupuesto cerrado, por escrito.',
  },
  {
    icon: 'Box',
    photo: 'procesoDiseno3d',
    alt: 'Plano isométrico 3D de pileta con corte estructural que muestra profundidad, escalones sumergidos, playa húmeda y solárium',
    title: 'Diseño en 3D',
    text: 'Ves tu pileta en tu patio antes de poner el primer ladrillo. Ajustamos forma, profundidad, escalones y solárium hasta que quedes conforme.',
  },
  {
    icon: 'HardHat',
    photo: 'procesoObra',
    alt: 'Estructura de hormigón proyectado con armadura de hierro y encofrado prolijo en obra residencial',
    title: 'Obra',
    text: 'Excavación, estructura, instalaciones y revestimiento con equipo propio. Un encargado de obra fijo y avances semanales por WhatsApp.',
  },
  {
    icon: 'Droplets',
    photo: 'procesoEntrega',
    alt: 'Pileta terminada con agua cristalina, escalones sumergidos y kit de control del agua en el solárium',
    title: 'Entrega y puesta en marcha',
    text: 'Llenado, tratamiento inicial del agua y una charla para que sepas cómo cuidarla. Garantía por escrito y, si querés, seguimos con el mantenimiento.',
  },
]

// Proyectos de ejemplo: reemplazar por obras reales y fotos propias del cliente.
// Si `gallery` tiene una sola foto (o se omite), las miniaturas de la modal se ocultan solas.
export const PROJECTS = [
  {
    title: 'Residencia Barrancas',
    place: 'San Isidro',
    type: 'residencial',
    size: '9 × 4 m',
    detail: 'Hormigón proyectado',
    year: 2025,
    photo: 'rectangular',
    summary:
      'Piscina familiar con playa húmeda integrada al jardín y solárium atérmico continuo, proyectada en 3D para aprovechar todo el sol de la tarde.',
    depth: '1,10 a 1,75 m',
    structure: 'Hormigón proyectado',
    finish: 'Venecitas azules',
    duration: '7 semanas',
    climate: 'Luces LED RGB',
    features: ['Playa húmeda', 'Solárium travertino', 'Cloración salina', 'Garantía 3 años'],
    gallery: ['rectangular', 'construccion', 'procesoDiseno3d'],
  },
  {
    title: 'Club de campo Los Talas',
    place: 'Pilar',
    type: 'comercial',
    size: '25 × 12 m',
    detail: 'Semiolímpica climatizada',
    year: 2024,
    photo: 'building',
    summary:
      'Piscina semiolímpica de uso intensivo con desborde finlandés, sala de máquinas automatizada y climatización para uso durante las cuatro estaciones.',
    depth: '1,40 a 2,10 m',
    structure: 'Hormigón armado H30',
    finish: 'Mosaico veneciano',
    duration: '12 semanas',
    climate: 'Bomba de calor + LED',
    features: ['Desborde finlandés', 'Dosificación automática', 'Habilitación comercial', 'Garantía 3 años'],
    gallery: ['building', 'procesoObra', 'procesoEntrega'],
  },
  {
    title: 'Quinta del Delta',
    place: 'Tigre',
    type: 'residencial',
    size: '8 × 3,5 m',
    detail: 'Venecitas azules',
    year: 2025,
    photo: 'delta',
    summary:
      'Diseño lineal revestido íntegramente en venecitas azul cobalto sobre terreno ribereño, con fundación reforzada, borde atérmico y deck de madera dura.',
    depth: '1,20 a 1,65 m',
    structure: 'Hormigón reforzado',
    finish: 'Venecitas cobalto',
    duration: '8 semanas',
    climate: 'Climatización solar',
    features: ['Fundación especial', 'Deck de lapacho', 'Borde atérmico', 'Garantía 3 años'],
    gallery: ['delta', 'reformas', 'procesoEntrega'],
  },
  {
    title: 'Casa en Cardales',
    place: 'Campana',
    type: 'residencial',
    size: '10 × 4,5 m',
    detail: 'Borde infinito',
    year: 2024,
    photo: 'twoChairs',
    summary:
      'Piscina con desborde infinito hacia la laguna, vaso compensador oculto y automatización completa manejable desde el celular.',
    depth: '1,20 a 1,80 m',
    structure: 'Hormigón proyectado',
    finish: 'Piedra Bali natural',
    duration: '9 semanas',
    climate: 'Bomba Inverter + LED',
    features: ['Borde infinito', 'Control por app', 'Cloración salina', 'Garantía 3 años'],
    gallery: ['twoChairs', 'construccion', 'procesoDiseno3d'],
  },
  {
    title: 'Hotel boutique',
    place: 'Pinamar',
    type: 'comercial',
    size: '15 × 7 m',
    detail: 'Con solárium y palmeras',
    year: 2023,
    photo: 'hotel',
    summary:
      'Piscina comercial climatizada con amplio solárium atérmico integrada al paisaje costero, ejecutada llave en mano en plazo cerrado antes de la temporada.',
    depth: '1,20 a 1,80 m',
    structure: 'Hormigón proyectado',
    finish: 'Mosaico veneciano',
    duration: '8 semanas',
    climate: 'Bomba de calor + LED',
    features: ['Cloración salina', 'Solárium travertino', 'Automatización', 'Garantía 3 años'],
    gallery: ['hotel', 'reformas', 'construccion'],
  },
  {
    title: 'Chalet La Lonja',
    place: 'Funes',
    type: 'residencial',
    size: '7 × 3 m',
    detail: 'Fibra de vidrio',
    year: 2025,
    photo: 'woodHouse',
    summary:
      'Instalación rápida con casco monocasco reforzado, vereda perimetral atérmica, gabinete de filtrado compacto e iluminación subacuática cálida.',
    depth: '1,35 m constante',
    structure: 'Fibra reforzada',
    finish: 'Gelcoat náutico',
    duration: '2 semanas',
    climate: 'Luces LED cálidas',
    features: ['Obra rápida', 'Borde atérmico', 'Filtro automatizado', 'Garantía escrita'],
    gallery: ['woodHouse', 'mantenimiento', 'procesoEntrega'],
  },
]

export const STATS = [
  { to: 30, suffix: '+', label: 'años haciendo piletas', note: 'desde 1995' },
  { to: 450, suffix: '+', label: 'piletas construidas' },
  { to: 1200, suffix: '+', label: 'clientes de mantenimiento' },
  { to: 3, suffix: ' años', label: 'de garantía estructural' },
]

export const VALUES = [
  'Presupuesto cerrado y por escrito',
  'Equipo propio, sin subcontratar',
  'Materiales de primeras marcas',
  'Cumplimos los plazos acordados',
  'Un técnico asignado después de la obra',
]

// Testimonios de ejemplo: reemplazar por reseñas reales.
export const TESTIMONIALS = [
  {
    name: 'Mariana G.',
    place: 'Pilar',
    text: 'Nos hicieron la pileta en dos meses y el encargado de obra nos mandaba fotos cada semana por WhatsApp. Quedó mejor que el render.',
  },
  {
    name: 'Carlos R.',
    place: 'Tigre',
    text: 'Les contraté el mantenimiento hace tres años. El agua está siempre en su punto y nunca tuve que llamar dos veces.',
  },
  {
    name: 'Lucía y Martín',
    place: 'San Isidro',
    text: 'Teníamos la pileta vieja con las venecitas rotas. La reformaron con borde nuevo y luces LED, y ahora es el centro de todas las juntadas.',
  },
  {
    name: 'Administración del club',
    place: 'Pinamar',
    text: 'Coordinaron la habilitación y la obra sin frenar la temporada. Respondieron siempre rápido y dejaron todo documentado.',
  },
]

export const FAQS = [
  {
    q: '¿Cuánto tarda la obra?',
    a: 'Depende del tipo de pileta. Una de fibra de vidrio puede estar lista en pocas semanas; una de hormigón proyectado con venecitas suele llevar entre 6 y 10 semanas. En la visita te damos un cronograma por escrito.',
  },
  {
    q: '¿Cuánto cuesta una pileta?',
    a: 'El precio cambia con las medidas, el tipo de construcción, el revestimiento y el equipamiento. Por eso hacemos un presupuesto a medida, detallado y cerrado. Escribinos y coordinamos la visita.',
  },
  {
    q: '¿Necesito permiso municipal?',
    a: 'En la mayoría de los municipios sí, y los requisitos cambian de uno a otro. Nos encargamos de la documentación y de los planos para que no tengas que hacer trámites.',
  },
  {
    q: '¿Qué cubre la garantía?',
    a: 'La garantía de 3 años cubre la estructura de la pileta. Los equipos tienen la garantía de su fabricante. Todo queda detallado en el contrato.',
  },
  {
    q: '¿Hacen mantenimiento de piletas que no construyeron?',
    a: 'Sí. Hacemos una primera visita para evaluar el estado del agua y los equipos, y armamos un abono mensual según el tamaño de tu pileta.',
  },
  {
    q: '¿En qué zonas trabajan?',
    a: 'Principalmente en zona norte del Gran Buenos Aires. También hacemos obras puntuales en la Costa Atlántica y en otras provincias, consultanos.',
  },
]

export const SERVICE_OPTIONS = ['Construcción', 'Mantenimiento', 'Reforma', 'Equipamiento', 'Otro']
