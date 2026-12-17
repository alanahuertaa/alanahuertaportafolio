// ─────────────────────────────────────────────
// PROYECTOS = ISLAS DEL ARCHIPIÉLAGO
// Para añadir un proyecto:
//   1. Crea content/<slug>/ con sus imágenes y ejecuta `python3 scripts/images.py`
//   2. Copia un objeto de esta lista y cambia textos, bloques e `island`
//   3. `island.kind` elige la decoración de la isla (ver world/islands.tsx)
//      e `island.pos` su posición [x, y, z] en el mundo 3D.
// Las imágenes se referencian como '<carpeta>/<nombre-sin-extensión>'.
// Los campos opcionales solo se muestran si existen.
// ─────────────────────────────────────────────

export type Block =
  | { t: 'lead'; text: string; sub?: string }
  | { t: 'text'; kicker?: string; title?: string; body: string[] }
  | { t: 'full'; img: string; caption?: string; bleed?: boolean }
  | { t: 'video'; name: string; poster: string; label: string; caption?: string }
  | { t: 'pair'; imgs: [string, string]; caption?: string; layout?: 'equal' | 'wide-left' | 'wide-right' }
  | { t: 'offset'; img: string; side: 'left' | 'right'; kicker?: string; title?: string; body?: string[] }
  | { t: 'mosaic'; imgs: string[]; caption?: string; cols?: 2 | 3 }
  | { t: 'strip'; imgs: string[]; caption?: string }
  | { t: 'stickers'; map: string; kicker?: string; title?: string; body?: string; caption?: string }
  | { t: 'passport'; spreads: string[]; labels?: string[]; caption?: string }
  | { t: 'swatches'; title?: string; body?: string; colors: { hex: string; name?: string }[] }
  | { t: 'specs'; title: string; kicker?: string; body?: string[]; img: string; items: [string, string][]; flip?: boolean }
  | { t: 'quote'; text: string; cite?: string }
  | { t: 'section'; label: string; title: string }
  | { t: 'stats'; items: { value: string; label: string }[] }
  | { t: 'steps'; title: string; items: string[] };

export type IslandKind = 'neon' | 'tea' | 'honey' | 'desert' | 'city';

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  islandName: string;
  disciplines: string[];
  year?: string;
  context?: string;
  role?: string;
  team?: boolean;
  tools?: string[];
  summary: string;
  purpose?: string;
  cover: string;
  theme: { bg: string; ink: string; muted: string; accent: string; card: string };
  island: { kind: IslandKind; pos: [number, number, number]; size: number; top: string; rock: string };
  blocks: Block[];
};

export const projects: Project[] = [
  {
    slug: 'neon-night-run',
    title: 'Neon Night Run',
    subtitle: 'Corriendo por Villas · carrera 5K nocturna con causa',
    islandName: 'Isla de liderazgo',
    disciplines: ['Identidad visual', 'Contenido digital', 'Dirección de proyecto'],
    year: '2024',
    context: 'Proyecto propio con causa social',
    role: 'Fundadora · identidad visual, contenido y coordinación',
    team: true,
    summary:
      'Neon Night Run fue una carrera 5K nocturna en Parque Fundidora con causa, creada desde cero, que buscaba generar una experiencia visual y recaudar fondos para Villas.',
    purpose: 'Llevar una idea desde cero hasta convertirla en algo real y donar el 100 % de los ingresos a Villas.',
    cover: 'neon-night-run/aerea',
    theme: { bg: '#0c0a10', ink: '#f4efe9', muted: '#a99fae', accent: '#e8f24a', card: '#17141d' },
    island: { kind: 'neon', pos: [10, 0.2, -5], size: 2.4, top: '#2a2533', rock: '#4a4352' },
    blocks: [
      { t: 'lead', text: '¿Cómo logramos que más de 1300 personas asistieran a un evento que no existía y sin presupuesto?', sub: 'Sin conocimiento ni experiencia previa, como estudiante de arquitectura en transición a mi primer semestre de diseño gráfico.' },
      { t: 'video', name: 'neon-night-run', poster: 'neon-night-run/video-poster', label: 'Video de la noche de Neon Night Run en Parque Fundidora', caption: 'Parque Fundidora, 21 de septiembre de 2024.' },
      { t: 'text', kicker: 'Por qué importa', title: 'El proyecto que mejor representa quién soy y cómo trabajo', body: ['Donde llevé una idea desde cero hasta convertirla en algo real. Todo comenzó con una idea que, en ese momento, parecía demasiado ambiciosa.'] },
      { t: 'steps', title: 'El proyecto comenzó con tres etapas', items: ['Investigación', 'Entrevistas y formación de equipo', 'Definir juntas y objetivos semanales'] },
      { t: 'offset', img: 'neon-night-run/equipo', side: 'right', kicker: 'Equipo', title: 'Liderar sin incentivos económicos', body: ['Liderar un equipo de 16 a 20 años de edad sin incentivos económicos fue uno de los mayores retos. Gran parte del proceso implicó mantener la motivación, resolver problemas constantemente y adaptarnos a lo que iba surgiendo.'] },
      { t: 'section', label: 'Identidad', title: 'Una experiencia coherente, desde lo visual hasta lo vivido' },
      { t: 'full', img: 'neon-night-run/logo-antes-despues', caption: 'Antes y después del logotipo (1.er semestre de Diseño Gráfico).' },
      { t: 'offset', img: 'neon-night-run/sesion', side: 'left', kicker: 'Contenido', title: 'Una narrativa visual desde el inicio', body: ['Al no existir material previo del evento, se desarrolló una sesión fotográfica como parte de la estrategia de contenido. Se invitó a creadores de contenido y perfiles afines al proyecto para facilitar su difusión en redes.'] },
      { t: 'section', label: 'Difusión', title: 'Alianzas, pantallas, radio y calle' },
      { t: 'text', body: ['Se gestionaron alianzas, patrocinios y negociaciones con distintas organizaciones. Como parte de esto, se generó contenido visual para pantallas en tiendas de Innovasport, ampliando el alcance del evento.', 'La difusión combinó estrategias digitales y presenciales: promoción en universidades, eventos, espacios públicos e iglesias, así como contacto directo con personas y una red de voluntarios que ayudaron a compartir el proyecto.'] },
      { t: 'full', img: 'neon-night-run/innovasport', caption: 'Contenido en pantallas de tiendas Innovasport.' },
      { t: 'pair', imgs: ['neon-night-run/eventos', 'neon-night-run/difusion'], layout: 'equal', caption: 'Presencia en eventos y difusión en Radio UDEM.' },
      { t: 'full', img: 'neon-night-run/rifas', caption: 'Rifas: camiseta de Rayados firmada, galletas @nanachapa y giftcard Innovasport.' },
      { t: 'offset', img: 'neon-night-run/kits', side: 'right', kicker: 'Producción', title: 'Kits, materiales y logística', body: ['En paralelo, se coordinó la producción de materiales, kits para participantes y la organización completa del evento, trabajando con múltiples personas y áreas al mismo tiempo.'] },
      { t: 'quote', text: 'Durante gran parte del proceso, parecía que el evento no iba a lograr la asistencia esperada. Hubo momentos en los que incluso se consideró reducir la meta.' },
      { t: 'text', body: ['Sin embargo, conforme se acercaba la fecha, la respuesta comenzó a cambiar. La cantidad de personas registrándose crecía cada día, superando las expectativas iniciales.'] },
      { t: 'stats', items: [{ value: '+1300', label: 'asistentes, sold out antes de lo previsto' }, { value: '+$70,000', label: 'recaudados' }, { value: '100 %', label: 'de los ingresos donado a Villas' }] },
      { t: 'mosaic', imgs: ['neon-night-run/evento-1', 'neon-night-run/evento-2', 'neon-night-run/evento-3'], cols: 3, caption: 'La noche del evento.' },
      { t: 'quote', text: 'No necesitas tener todo resuelto para empezar, solo la intención de hacerlo realidad.', cite: 'Lo que este proyecto reafirmó' },
    ],
  },
  {
    slug: 'fontea',
    title: 'Fontea',
    subtitle: 'Casa de té · identidad visual',
    islandName: 'Isla de identidad',
    disciplines: ['Identidad visual'],
    year: '2025',
    summary:
      'Fontea es una casa de té inspirada en la tranquilidad y riqueza natural de los Altos de Chiapas. Nace del deseo de reconectar con la tierra a través de aromas, sabores y el sentimiento de calma que transmite la naturaleza.',
    purpose: 'Reconectar con la tierra a través de aromas, sabores y calma.',
    cover: 'fontea/cover',
    theme: { bg: '#14261f', ink: '#efe9dc', muted: '#a8b3a4', accent: '#bb9a5d', card: '#1c3229' },
    island: { kind: 'tea', pos: [18, 0.9, -9], size: 2.2, top: '#617a62', rock: '#8c7b64' },
    blocks: [
      { t: 'full', img: 'fontea/logo-mockup', bleed: true },
      { t: 'offset', img: 'fontea/ventana', side: 'right', kicker: 'Logotipo', title: 'Un símbolo dorado de trazos entrelazados', body: ['El logotipo acompaña al nombre de la marca con un símbolo dorado y el descriptor «casa de té».'] },
      { t: 'section', label: 'Referencias', title: 'Bosque, agua y helechos' },
      { t: 'mosaic', imgs: ['fontea/ref-bosque', 'fontea/ref-agua', 'fontea/ref-helechos'], cols: 3, caption: 'La naturaleza de los Altos de Chiapas como punto de partida.' },
      { t: 'swatches', title: 'Colorimetría', body: 'La colorimetría es fundamental en la creación y gestión de una marca porque garantiza la coherencia visual en todos los puntos de contacto, reforzando la identidad y percepción del negocio.', colors: [{ hex: '#bb9a5d', name: 'Dorado' }, { hex: '#617a62', name: 'Salvia' }, { hex: '#192e27', name: 'Bosque' }] },
      { t: 'section', label: 'Aplicaciones', title: 'Identidad visual' },
      { t: 'full', img: 'fontea/papeleria', caption: 'Papelería: hoja membretada, sobres, tarjetas y lata.' },
      { t: 'pair', imgs: ['fontea/cover', 'fontea/logo-mockup-2'], layout: 'wide-left' },
    ],
  },
  {
    slug: 'amari',
    title: 'Amari',
    subtitle: 'Honey rooibos · identidad y empaque',
    islandName: 'Isla de logotipo',
    disciplines: ['Identidad visual', 'Empaque'],
    year: '2025',
    summary:
      'Marca de té que combina la esencia de varios matices que representan los Altos de Chiapas y su naturaleza. Amari busca transmitir calma y paz, con esencia de calidez y un equilibrio combinado con la naturaleza.',
    purpose: 'Transmitir calma, paz y calidez en equilibrio con la naturaleza.',
    cover: 'amari/cover',
    theme: { bg: '#f3e6d8', ink: '#3a1d0e', muted: '#7d5a45', accent: '#a4471c', card: '#ead6c2' },
    island: { kind: 'honey', pos: [26, 0.4, -2], size: 2.1, top: '#d08a4c', rock: '#9b5a35' },
    blocks: [
      { t: 'full', img: 'amari/lata', bleed: true },
      { t: 'offset', img: 'amari/logo', side: 'left', kicker: 'Logotipo', title: 'Calidez y calma', body: ['Un símbolo floral sobre el nombre en serif y el descriptor «honey rooibos» en itálica.'] },
      { t: 'pair', imgs: ['amari/ref-canon', 'amari/logo-negativo'], layout: 'wide-left', caption: 'Referencia cromática y versión en negativo del logotipo.' },
      { t: 'full', img: 'amari/cover', caption: 'Aplicación en bolsitas de té.' },
    ],
  },
  {
    slug: 'hilo-adventure',
    title: 'Hilo & Adventure',
    subtitle: 'Fotografía conceptual y de producto',
    islandName: 'Isla de fotografía',
    disciplines: ['Fotografía'],
    year: '2025',
    summary:
      'Dos ejercicios fotográficos que parten de un concepto: la reinterpretación de un álbum musical y una fotografía de producto que busca transmitir la emoción de lo inesperado.',
    cover: 'hilo-adventure/adventure',
    theme: { bg: '#0d0b09', ink: '#f1e8dc', muted: '#a3978a', accent: '#d9a45a', card: '#1a1612' },
    island: { kind: 'desert', pos: [21.5, -0.3, 7], size: 2.2, top: '#d8b27a', rock: '#8a6d4b' },
    blocks: [
      { t: 'section', label: '01', title: 'Hilo' },
      {
        t: 'specs',
        kicker: 'Reinterpretación fotográfica del álbum «Corazón partío» de Alejandro Sanz',
        title: 'Significado',
        body: [
          'La mano rota representa un corazón roto que, incluso en esas circunstancias, sigue sosteniendo algo delicado: una taza con una flor que simboliza el amor, la esperanza que no puede soltar.',
          'El contraste entre lo roto y lo frágil habla de la persona que sigue intentando cuidar algo que la lastima. La captura de un amor que es sostenido con el último dedo antes de dejarlo ir.',
        ],
        img: 'hilo-adventure/hilo',
        items: [['ISO', '1000'], ['Obturador', '1/80'], ['Diafragma', 'f/5.6'], ['Encuadre', 'Apaisado'], ['Plano', 'Plano detalle'], ['Ángulo', 'Frontal'], ['Dirección de luz', 'Lateral'], ['Iluminación', 'Blanca'], ['Modificador', 'Diffuser 200'], ['Composición', 'Asimetría'], ['Elementos', 'Taza, flor']],
      },
      { t: 'section', label: '02', title: 'Adventure Inspired' },
      {
        t: 'specs',
        flip: true,
        kicker: 'Concepto',
        title: 'El misterio de lo desconocido',
        body: [
          'Explorar la aventura representando el misterio en un entorno aventurero: en la oscuridad, en medio del desierto, con solo la sombra de un jaguar que simboliza la sensación de lo desconocido.',
          'La foto busca transmitir la emoción dentro de lo inesperado, con cada elemento de intensidad y la elegancia del perfume que nos invita a descubrir la aventura.',
        ],
        img: 'hilo-adventure/adventure',
        items: [['ISO', '250'], ['Velocidad', '1/100'], ['Diafragma', 'f/5.6'], ['Encuadre', 'Apaisado'], ['Iluminación', 'Directa, blanca y amarilla'], ['Dirección de luz', 'Baja y lateral'], ['Ángulo', 'Frontal'], ['Composición', 'Regla de tercios'], ['Props', 'Arena, jaguar de papel, agua']],
      },
    ],
  },
  {
    slug: 'click-paulista',
    title: 'Click Paulista',
    subtitle: 'Mapa, pasaporte y Jenga de São Paulo',
    islandName: 'Isla editorial',
    disciplines: ['Diseño editorial', 'Juego', 'Fotografía'],
    year: '2025',
    context: 'Trabajo en equipo',
    role: 'Fotografías y edición; diseño y fabricación en equipo',
    team: true,
    summary:
      'Diseñamos un mapa de São Paulo pensado para jóvenes, con tarjetas y un pasaporte lleno de información útil y divertida. Buscamos que explorar la ciudad fuera entretenido, con lenguaje casual y recomendaciones que realmente interesaran a quien lo use.',
    purpose: 'Presentar la información de São Paulo de una manera creativa y visualmente atractiva.',
    cover: 'click-paulista/creativo-19',
    theme: { bg: '#fbf1ef', ink: '#2a1020', muted: '#7a5866', accent: '#d6246e', card: '#f6e0e4' },
    island: { kind: 'city', pos: [12, 0.6, 6.5], size: 2.3, top: '#f0d9dc', rock: '#a5848a' },
    blocks: [
      { t: 'full', img: 'click-paulista/hero', bleed: true },
      { t: 'offset', img: 'click-paulista/creativo-01', side: 'left', kicker: 'Mapa · frontal', title: 'Cada rincón del mapa está lleno de detalles', body: ['Detalles interesantes, cuidadosamente pensados para sorprender y guiar al usuario.'] },
      { t: 'stickers', map: 'click-paulista/creativo-03', kicker: 'Mapa · reverso', title: 'Pega tus stickers', body: 'En el reverso del mapa cada lugar espera su sticker. Despégalo de la hoja y llévalo a su silueta blanca: arrástralo, o tócalo y luego toca su lugar.' },
      { t: 'section', label: 'Pasaporte creativo', title: 'Un librito creado a mano' },
      { t: 'pair', imgs: ['click-paulista/creativo-11', 'click-paulista/creativo-14'], layout: 'equal', caption: 'Con stickers para ir pegando en los lugares visitados.' },
      { t: 'passport', spreads: ['click-paulista/pasaporte-1', 'click-paulista/pasaporte-2', 'click-paulista/pasaporte-3', 'click-paulista/pasaporte-4', 'click-paulista/pasaporte-5', 'click-paulista/pasaporte-6'], labels: ['Bem-vindo', 'Conoce el lenguaje', 'Sobreviviendo São Paulo 101', 'Estampitas', 'Por visitar', 'Ruta de sabores'], caption: 'Ábrelo y pasa las páginas: toca, desliza o usa las flechas.' },
      { t: 'mosaic', imgs: ['click-paulista/creativo-12', 'click-paulista/creativo-15', 'click-paulista/creativo-16', 'click-paulista/creativo-17', 'click-paulista/creativo-18', 'click-paulista/creativo-20'], cols: 3, caption: 'Fotografías y edición realizadas por mí.' },
      { t: 'section', label: 'Jenga', title: 'Un juego hecho desde cero' },
      { t: 'text', kicker: 'Objetivo', body: ['Creamos un Jenga completamente desde cero, a partir del mapa y las tarjetas: diseñamos cada pieza, la fabricamos y la ensamblamos cuidadosamente.', 'Incorporamos una paleta de colores vibrante para reflejar la energía de la ciudad y acompañamos el juego con un mapa-guía lleno de datos útiles, además de un rompecabezas interactivo que complementa la experiencia.'] },
      { t: 'mosaic', imgs: ['click-paulista/creativo-22', 'click-paulista/creativo-23', 'click-paulista/creativo-24', 'click-paulista/creativo-25', 'click-paulista/creativo-26'], cols: 3, caption: 'Proceso de fabricación.' },
      { t: 'pair', imgs: ['click-paulista/creativo-27', 'click-paulista/creativo-02'], layout: 'equal' },
      { t: 'full', img: 'click-paulista/creativo-28', caption: 'Resultado final.' },
    ],
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
