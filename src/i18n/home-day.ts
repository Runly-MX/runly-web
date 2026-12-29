// Copy for the home page: one working day in a fictitious store, "Mercado Nogal", told with real product captures.
// Truth limits: docs/home-v2/CAPABILITIES.md (no module counts, no backup, isolation or price claims).
const es = {
  meta: {
    title: "Runly | Software para administrar tu empresa en un solo lugar",
    description: "Ventas, inventario, compras, flota, proyectos, chat y cuentas en un solo sistema modular. Con punto de venta, varias empresas y un asistente que responde con tus datos.",
  },
  skip: "Ir a contacto",
  hero: {
    title: "Todo lo que pasa en tu empresa pasa en Runly",
    lead: "Ventas, inventario, compras, equipo y cuentas en un solo sistema, en tu computadora y en tu teléfono. Instalas solo lo que usas.",
    cta: "Solicitar una demostración",
    more: "Recorre un día con Runly",
    alt: "Pantalla de inicio de Runly con la agenda, los pendientes y los módulos de la empresa",
  },
  clock: "Hora del recorrido",
  morning: {
    title: "Abres y ya sabes qué sigue",
    text: "Lo primero que ves es tu día: tu próxima junta, tus mensajes y los módulos que más usas. Desde la computadora o camino al trabajo.",
    alt: "Calendario semanal de Runly con entregas, juntas y cortes de caja",
    phoneAlt: "Inicio de Runly en un teléfono",
  },
  coffee: {
    title: "Se acaba el café. Ya viene más.",
    beats: [
      { title: "Alguien avisa", text: "Julián lo escribe en el canal de operación y todos lo leen al momento.", alt: "Conversación del equipo en el chat de Runly" },
      { title: "Se pide", text: "La compra sale con su proveedor, sus cantidades y la aprobación de quien decide.", alt: "Orden de compra de café en Runly" },
      { title: "Se vende", text: "Al recibirlo, el café vuelve al catálogo con su precio y sus existencias, listo para la caja.", alt: "Catálogo de productos de Runly con fotografías" },
    ],
  },
  route: {
    title: "La entrega va en camino",
    text: "Sabes qué vehículos están disponibles y cuáles en mantenimiento. Los seguros y las licencias avisan antes de vencer.",
    alt: "Panel de flota de Runly con los vehículos de la empresa",
    phoneAlt: "La flota de la empresa en un teléfono",
  },
  rush: {
    title: "Hora pico, y la fila avanza",
    text: "Runly POS cobra rápido y sigue cobrando en efectivo aunque se vaya el internet.",
    cta: "Conoce Runly POS",
    alt: "Runly POS con fotos de productos y una venta en curso",
  },
  poster: {
    title: "El fin de semana hay promoción",
    text: "Diseñas el cartel en Studio, repartes las tareas en Proyectos y el equipo se entera sin salir de Runly.",
    alt: "Editor de Runly Studio con el cartel de una promoción de pan dulce",
    posterAlt: "Cartel terminado: 2 x 1 en pan dulce",
    boardAlt: "Tablero de tareas de la promoción en Proyectos",
  },
  sunset: {
    title: "Cierras y sabes cómo te va",
    text: "Hoy, la semana o los últimos 30 días: ventas, productos, formas de pago y cajas en gráficas que se entienden de un vistazo.",
    alt: "Analítica de ventas de Runly con los totales y la gráfica de los últimos 30 días",
  },
  night: {
    question: "¿Qué eventos tengo hoy en el calendario Entregas?",
    title: "Pregúntale a MirAI",
    text: "El asistente de Runly responde con los datos que tú puedes ver. Si le pides un cambio, primero te lo muestra y tú decides.",
    cta: "Conoce a MirAI",
    alt: "Conversación con MirAI, el asistente de Runly, en un teléfono",
  },
  companies: {
    names: ["Mercado Nogal", "Cafetería Nogal"],
    title: "Y mañana, en tu otra empresa",
    text: "Pasas de una empresa a otra en el mismo lugar. Cada una tiene su gente, sus módulos y sus permisos, y cada persona ve solo lo que le toca.",
    alt: "Selector de empresa de Runly con dos empresas",
    rolesAlt: "Permisos del puesto Cajero, con lo que puede ver, crear y editar",
  },
  modules: {
    title: "Arma tu propio día",
    text: "Cada área es un módulo. Empieza con uno y agrega los demás cuando los necesites.",
    hint: "Toca un módulo para ver qué hace.",
    cta: "Ver todos los módulos",
  },
  extend: {
    title: "¿Falta algo? Se construye",
    text: "Podemos desarrollar un módulo para tu forma de trabajar, o puede hacerlo tu propio equipo.",
    links: [
      { href: "/runly-developer", label: "Runly Developer", text: "Crea módulos, plantillas y automatizaciones, y conéctalos con tu asistente de IA." },
      { href: "/marketplace/", label: "Marketplace", text: "Recursos de Runly y de la comunidad para no empezar de cero." },
      { href: "/arquitectura", label: "Arquitectura", text: "Cómo está hecho Runly por dentro, para tu equipo técnico." },
    ],
  },
  start: {
    title: "Así empezamos",
    steps: [
      { title: "Nos cuentas", text: "Cómo trabajas hoy, qué te quita tiempo y qué herramientas ya usas." },
      { title: "Proponemos", text: "Los módulos que te sirven y los ajustes que hagan falta, con un alcance claro." },
      { title: "Lo ponemos en marcha", text: "Configuramos tu empresa, pasamos tus datos y enseñamos a tu equipo." },
      { title: "Seguimos contigo", text: "Soporte en español con quienes hacen Runly, y nuevos módulos cuando crezcas." },
    ],
  },
  faq: {
    title: "Lo que suelen preguntarnos",
    items: [
      { q: "¿Runly funciona para empresas pequeñas?", a: "Sí. Puedes empezar con uno o dos módulos, como Punto de venta o Chat y Calendario, y agregar otros cuando los necesites. También sirve si administras varias empresas." },
      { q: "¿Tengo que contratar todos los módulos?", a: "No. Eliges los que vas a usar. Si más adelante necesitas otro, se instala en el mismo Runly sin empezar de nuevo." },
      { q: "¿Pueden hacer algo a la medida de mi empresa?", a: "Sí. El equipo de Racoon Devs desarrolla módulos propios para cálculos, aprobaciones o procesos que no estén en el catálogo." },
      { q: "¿Cómo funciona con varias empresas?", a: "Entras con una sola cuenta. Cada empresa tiene sus miembros, módulos y permisos, y puedes tener un puesto distinto en cada una." },
      { q: "¿Cómo se protegen mis datos?", a: "Cada persona entra con su cuenta y ve solo lo que sus permisos le dan. La seguridad, los respaldos y la recuperación se definen y se comprueban contigo antes de empezar." },
      { q: "¿Cuánto cuesta?", a: "Depende de los módulos, de cuántas personas lo usarán y de si necesitas algo a la medida. Cuéntanos tu caso y te mandamos una propuesta." },
      { q: "¿Cuánto tarda ponerlo en marcha?", a: "Lo acordamos después de revisar los módulos, los datos que hay que pasar y la capacitación. Recibes las etapas por escrito antes de empezar." },
    ],
  },
};

export type DayCopy = typeof es;

const en: DayCopy = {
  meta: {
    title: "Runly | Business management software, all in one place",
    description: "Sales, inventory, purchasing, fleet, projects, chat and accounts in one modular system. With point of sale, several companies and an assistant that answers from your data.",
  },
  skip: "Skip to contact",
  hero: {
    title: "Your whole business day, in Runly",
    lead: "Sales, inventory, purchasing, people and accounts in one system, on your computer and your phone. You install only what you use.",
    cta: "Request a demo",
    more: "Walk through a day with Runly",
    alt: "Runly home screen with the day's agenda, tasks and the company's modules (Spanish interface)",
  },
  clock: "Time of day",
  morning: {
    title: "You open it and know what's next",
    text: "The first thing you see is your day: your next meeting, your messages and the modules you use most. At your desk or on the way to work.",
    alt: "Runly weekly calendar with deliveries, meetings and register closings",
    phoneAlt: "Runly home screen on a phone",
  },
  coffee: {
    title: "The coffee runs out. More is coming.",
    beats: [
      { title: "Someone speaks up", text: "Julián posts it in the operations channel and everyone reads it right away.", alt: "Team conversation in Runly chat" },
      { title: "It gets ordered", text: "The purchase goes out with its supplier, quantities and the right approval.", alt: "Coffee purchase order in Runly" },
      { title: "It gets sold", text: "Once received, the coffee is back in the catalog with its price and stock, ready for the register.", alt: "Runly product catalog with photographs" },
    ],
  },
  route: {
    title: "The delivery is on its way",
    text: "You know which vehicles are available and which are in maintenance. Insurance and licenses warn you before they expire.",
    alt: "Runly fleet dashboard with the company's vehicles",
    phoneAlt: "The company fleet on a phone",
  },
  rush: {
    title: "Rush hour, and the line keeps moving",
    text: "Runly POS charges quickly and keeps taking cash even when the internet goes down.",
    cta: "See Runly POS",
    alt: "Runly POS with product photos and a sale in progress",
  },
  poster: {
    title: "There's a promotion this weekend",
    text: "Design the poster in Studio, split the tasks in Projects and keep everyone posted without leaving Runly.",
    alt: "Runly Studio editor with a poster for a sweet bread promotion",
    posterAlt: "Finished poster: two for one on sweet bread",
    boardAlt: "Task board for the promotion in Projects",
  },
  sunset: {
    title: "You close and know how it's going",
    text: "Today, this week or the last 30 days: sales, products, payment methods and registers in charts you understand at a glance.",
    alt: "Runly sales analytics with totals and the chart of the last 30 days",
  },
  night: {
    question: "What do I have today in the Deliveries calendar?",
    title: "Ask MirAI",
    text: "Runly's assistant answers with the data you are allowed to see. If you ask for a change, it shows you first and you decide.",
    cta: "Meet MirAI",
    alt: "Conversation with MirAI, Runly's assistant, on a phone (in Spanish)",
  },
  companies: {
    names: ["Mercado Nogal", "Cafetería Nogal"],
    title: "And tomorrow, in your other company",
    text: "Move from one company to another in the same place. Each has its own people, modules and permissions, and everyone sees only what concerns them.",
    alt: "Runly company switcher with two companies",
    rolesAlt: "Permissions of the Cashier role: what it can view, create and edit",
  },
  modules: {
    title: "Build your own day",
    text: "Each area is a module. Start with one and add the rest when you need them.",
    hint: "Tap a module to see what it does.",
    cta: "See every module",
  },
  extend: {
    title: "Something missing? We build it",
    text: "We can develop a module for the way you work, or your own team can.",
    links: [
      { href: "/runly-developer", label: "Runly Developer", text: "Create modules, templates and automations, and connect them to your AI assistant (in Spanish)." },
      { href: "/marketplace/", label: "Marketplace", text: "Resources from Runly and the community so you don't start from zero (in Spanish)." },
      { href: "/en/arquitectura", label: "Architecture", text: "How Runly works inside, for your technical team." },
    ],
  },
  start: {
    title: "How we start",
    steps: [
      { title: "You tell us", text: "How you work today, what takes up your time and which tools you already use." },
      { title: "We propose", text: "The modules that help you and the changes you need, with a clear scope." },
      { title: "We set it up", text: "We configure your company, bring in your data and teach your team." },
      { title: "We stay with you", text: "Support from the people who make Runly, and new modules as you grow." },
    ],
  },
  faq: {
    title: "What people usually ask",
    items: [
      { q: "Does Runly work for small companies?", a: "Yes. You can start with one or two modules, such as Point of sale or Chat and Calendar, and add others when you need them. It also works if you run several companies." },
      { q: "Do I have to take every module?", a: "No. You choose the ones you will use. If you need another later, it is installed in the same Runly without starting over." },
      { q: "Can you build something for my company?", a: "Yes. The Racoon Devs team develops custom modules for calculations, approvals or processes that are not in the catalog." },
      { q: "How does it work with several companies?", a: "You sign in with one account. Each company has its own members, modules and permissions, and you can have a different role in each." },
      { q: "How is my data protected?", a: "Everyone signs in with their own account and sees only what their permissions allow. Security, backups and recovery are defined and checked with you before we start." },
      { q: "How much does it cost?", a: "It depends on the modules, how many people will use it and whether you need something custom. Tell us your case and we will send a proposal." },
      { q: "How long does it take to set up?", a: "We agree on it after reviewing the modules, the data to bring in and the training. You get the stages in writing before we start." },
    ],
  },
};

export const homeDay = { es, en };
