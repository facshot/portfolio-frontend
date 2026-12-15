import type { Lang } from "./projects";

export const copy = {
  en: {
    nav: { work: "Work", about: "About", contact: "Contact" },
    role: "Frontend developer",
    status: "Open to remote frontend roles and freelance work",
    headline: "I build interfaces people can use on day one.",
    intro:
      "Dashboards, booking flows, stores and interactive 3D, built with React, Next.js, TypeScript and Tailwind. Every project below is live: open it and click around.",
    seeWork: "See the work",
    contactMe: "Get in touch",
    workTitle: "Selected work",
    workNote: "Live demos. Sample data, real interfaces.",
    live: "Open live demo",
    code: "Source code",
    aboutTitle: "About",
    about: [
      "I'm Facundo, a developer from Tucumán, Argentina. I've spent the last years building software for small and medium businesses: restaurants, gyms, stores, clinics and logistics companies.",
      "That work taught me to care about the details users feel: fast pages, clear states, forms that don't fight you, and layouts that hold up on a phone.",
      "I work remotely, communicate in writing and ship in small, reviewable steps.",
    ],
    stackTitle: "Tools I use every day",
    contactTitle: "Let's talk",
    contactText:
      "Hiring for a frontend role or need an interface built? Send me a message and I'll get back to you.",
    footer: "Built with Next.js and Tailwind CSS.",
  },
  es: {
    nav: { work: "Proyectos", about: "Sobre mí", contact: "Contacto" },
    role: "Desarrollador frontend",
    status: "Disponible para puestos frontend remotos y trabajos freelance",
    headline: "Hago interfaces que se entienden desde el primer día.",
    intro:
      "Dashboards, flujos de reserva, tiendas y 3D interactivo, hechos con React, Next.js, TypeScript y Tailwind. Todos los proyectos de abajo están online: abrilos y probalos.",
    seeWork: "Ver proyectos",
    contactMe: "Contactame",
    workTitle: "Proyectos",
    workNote: "Demos online. Datos de ejemplo, interfaces reales.",
    live: "Abrir demo",
    code: "Código",
    aboutTitle: "Sobre mí",
    about: [
      "Soy Facundo, desarrollador de Tucumán, Argentina. Los últimos años hice software para pymes: restaurantes, gimnasios, tiendas, clínicas y empresas de logística.",
      "Ese trabajo me enseñó a cuidar los detalles que el usuario siente: páginas rápidas, estados claros, formularios simples y pantallas que funcionan bien en el celular.",
      "Trabajo de forma remota, me comunico por escrito y entrego en pasos chicos y fáciles de revisar.",
    ],
    stackTitle: "Herramientas que uso todos los días",
    contactTitle: "Hablemos",
    contactText:
      "¿Buscás a alguien para un puesto frontend o necesitás una interfaz? Escribime y te respondo.",
    footer: "Hecho con Next.js y Tailwind CSS.",
  },
} satisfies Record<Lang, unknown>;

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Radix UI / shadcn",
  "Three.js",
  "Vite",
  "Supabase",
  "Vercel",
  "Git",
];
