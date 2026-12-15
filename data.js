// ============================================================================
//  data.js — Toda la información personal del portafolio
//  Edita este archivo para actualizar los datos de la app.
// ============================================================================

export const profile = {
  name: 'Thiago Murúa',
  firstName: 'Thiago',
  role: 'Barbero · DJ · Estudiante',
  age: 18,
  city: 'San Vicente',
  province: 'Buenos Aires',
  country: 'Argentina',
  location: 'San Vicente, Buenos Aires, Argentina',
  tagline:
    'Me apasiona el mundo de la barbería y la música, disfruto cortar el pelo ' +
    'y expresarme a través de la música como DJ. También me interesa el mundo ' +
    'de las finanzas, el trading y la bolsa, siempre buscando aprender cosas ' +
    'nuevas, desarrollar habilidades y encontrar oportunidades para crecer.',
  photo: require('../assets/profile.jpg'),
};

export const contact = {
  email: 'thiagomurua2097@gmail.com',
  phone: '2224543412',
  phoneDisplay: '+54 222 454-3412',
  whatsapp: '542224543412',
  instagram: '_thiagomurua',
  instagramUrl: 'https://instagram.com/_thiagomurua',
};

export const education = [
  {
    id: 'tec2',
    icon: 'school',
    title: 'Escuela Técnica N°2',
    level: 'Educación Secundaria',
    period: 'Secundario',
    description:
      'Formación secundaria con orientación técnica. Base sólida en ' +
      'resolución de problemas, trabajo en equipo y disciplina de estudio.',
    highlights: [
      'Título de Educación Secundaria',
      'Orientación técnica',
      'Proyectos prácticos en taller',
    ],
  },
  {
    id: 'auto',
    icon: 'trending-up',
    title: 'Autodidacta en finanzas y trading',
    level: 'Formación continua',
    period: 'Actualidad',
    description:
      'Estudio autodidacta del mercado financiero, la bolsa y las finanzas, ' +
      'buscando siempre nuevas oportunidades y habilidades para crecer.',
    highlights: ['Análisis de mercados', 'Finanzas personales', 'Gestión de riesgo'],
  },
];

export const skills = {
  technical: [
    { id: 'barberia', icon: 'cut', label: 'Barbería y cortes', level: 5 },
    { id: 'dj', icon: 'musical-notes', label: 'DJ y mezcla musical', level: 5 },
    { id: 'trading', icon: 'stats-chart', label: 'Trading y bolsa', level: 4 },
    { id: 'finanzas', label: 'Finanzas', icon: 'cash-outline', level: 4 },
    { id: 'atencion', icon: 'people', label: 'Atención al cliente', level: 5 },
    { id: 'tech', icon: 'code-slash', label: 'Tecnología', level: 3 },
  ],
  soft: [
    { id: 'aprender', icon: 'book', label: 'Aprendizaje continuo' },
    { id: 'crecer', icon: 'rocket', label: 'Busca oportunidades para crecer' },
    { id: 'creatividad', icon: 'color-palette', label: 'Creatividad y expresión' },
    { id: 'disciplina', icon: 'calendar', label: 'Disciplina y constancia' },
    { id: 'comunicacion', icon: 'chatbubbles', label: 'Buena comunicación' },
    { id: 'equipo', icon: 'handshake', label: 'Trabajo en equipo' },
  ],
};

export const interests = [
  { id: 'barberia', icon: 'cut', title: 'Barbería', text: 'Cortar el pelo y cuidar el detalle.' },
  { id: 'musica', icon: 'musical-notes', title: 'Música', text: 'Expresarme como DJ.' },
  { id: 'finanzas', icon: 'stats-chart', title: 'Finanzas', text: 'Trading, bolsa y oportunidades.' },
];

export const socialLinks = [
  { id: 'ig', icon: 'logo-instagram', label: 'Instagram', value: '@_thiagomurua', url: contact.instagramUrl },
  { id: 'mail', icon: 'mail', label: 'Email', value: contact.email, url: `mailto:${contact.email}` },
  { id: 'tel', icon: 'call', label: 'Teléfono', value: contact.phoneDisplay, url: `tel:${contact.phone}` },
];
