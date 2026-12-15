export type Lang = "en" | "es";

export type Project = {
  slug: string;
  name: string;
  image: string;
  live: string;
  code?: string;
  kind: Record<Lang, string>;
  summary: Record<Lang, string>;
  stack: string[];
  featured?: boolean;
};

// To add, remove or reorder pieces, edit this list. Images live in /public/work.
export const projects: Project[] = [
  {
    slug: "despiece",
    name: "Despiece",
    image: "/work/despiece.jpg",
    live: "https://despiece-3d.vercel.app",
    code: "https://github.com/facshot/despiece",
    featured: true,
    kind: { en: "Interactive 3D viewer", es: "Visor 3D interactivo" },
    summary: {
      en: "Exploded-view viewer: rotate an air-conditioner unit, take it apart step by step and tap any of its 22 parts to see materials and specs. Solid, X-ray and blueprint modes, keyboard shortcuts and a mobile layout.",
      es: "Visor de vista explosionada: girás un aire acondicionado, lo desarmás paso a paso y tocás cualquiera de sus 22 piezas para ver materiales y especificaciones. Modos sólido, rayos X y plano, atajos de teclado y versión para celular.",
    },
    stack: ["TypeScript", "Three.js", "Vite"],
  },
  {
    slug: "canela-salvia",
    name: "Canela & Salvia",
    image: "/work/canela-salvia.jpg",
    live: "https://fatech-canela-salvia.vercel.app",
    featured: true,
    kind: { en: "Restaurant website", es: "Sitio de restaurante" },
    summary: {
      en: "Editorial site for a Peruvian-Mediterranean restaurant with menu, table bookings, delivery and an admin panel.",
      es: "Sitio editorial para un restaurante peruano-mediterráneo con menú, reservas, delivery y panel de administración.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "Radix UI"],
  },
  {
    slug: "logicore",
    name: "LogiCore",
    image: "/work/logicore.jpg",
    live: "https://fatech-logicore.vercel.app",
    featured: true,
    kind: { en: "Logistics dashboard", es: "Panel de logística" },
    summary: {
      en: "Fleet and shipment control panel with a live vehicle map, activity feed and upcoming deliveries.",
      es: "Panel de control de flota y envíos con mapa de vehículos en vivo, actividad en tiempo real y próximas entregas.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "ironpulse",
    name: "IronPulse Gym",
    image: "/work/ironpulse.jpg",
    live: "https://fatech-ironpulse-gym.vercel.app",
    kind: { en: "Gym website + bookings", es: "Sitio de gimnasio + reservas" },
    summary: {
      en: "High-contrast landing for a gym with membership plans, class schedule, class booking and an admin area.",
      es: "Landing de alto contraste para un gimnasio con planes, horarios de clases, reserva de clases y área de administración.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Vite"],
  },
  {
    slug: "restopro",
    name: "RestoPro",
    image: "/work/restopro.jpg",
    live: "https://fatech-restopro.vercel.app",
    kind: { en: "Delivery operations app", es: "App de operación de delivery" },
    summary: {
      en: "Delivery dashboard with three views (admin, rider and customer), live orders, riders on route and an orders-per-hour chart.",
      es: "Panel de delivery con tres vistas (admin, repartidor y cliente), pedidos en vivo, repartidores en ruta y gráfico de pedidos por hora.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "nexus-crm",
    name: "NexusCRM",
    image: "/work/nexus-crm.jpg",
    live: "https://fatech-nexus-crm.vercel.app",
    kind: { en: "Sales CRM", es: "CRM de ventas" },
    summary: {
      en: "CRM with dashboard, contacts, pipeline, calendar and activities, plus a sales funnel and revenue charts. Includes dark mode.",
      es: "CRM con dashboard, contactos, pipeline, calendario y actividades, más embudo de ventas y gráficos de ingresos. Tiene modo oscuro.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Chart.js"],
  },
  {
    slug: "vinoteca",
    name: "Vinoteca Premium",
    image: "/work/vinoteca.jpg",
    live: "https://fatech-vinoteca-premium.vercel.app",
    kind: { en: "E-commerce", es: "E-commerce" },
    summary: {
      en: "Wine store with hero carousel, categories, search, product pages, cart and an admin panel.",
      es: "Tienda de vinos con carrusel, categorías, buscador, ficha de producto, carrito y panel de administración.",
    },
    stack: ["React", "Tailwind CSS", "React Router", "Vite"],
  },
  {
    slug: "kiosquin",
    name: "Kiosquin",
    image: "/work/kiosquin.jpg",
    live: "https://fatech-kiosquin.vercel.app",
    kind: { en: "Point of sale", es: "Punto de venta" },
    summary: {
      en: "POS and back office for a convenience store: sales, stock alerts, customers, suppliers, cash register and reports.",
      es: "Punto de venta y gestión para un kiosco: ventas, alertas de stock, clientes, proveedores, caja y reportes.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

export const profile = {
  name: "Facundo Amado",
  location: "Tucumán, Argentina",
  github: "https://github.com/facshot",
  instagram: "https://www.instagram.com/fatech.ar",
  // Add these to show them in the contact section.
  email: "",
  linkedin: "",
};
