import puraCanteraLogo from "../assets/pura-cantera-logo.png"
export const projects = [
  {
    id: 1,
    title: "ÉLAN Store",
    category: "E-commerce",
    description: {
      es: "Tienda de indumentaria femenina con catálogo, filtros por categoría, carrito de compras y checkout completo con validación de formulario.",
      en: "Women's clothing store with catalog, category filters, shopping cart and complete checkout with form validation."
    },
    techs: ["React", "Tailwind CSS", "Zustand", "React Router"],
    github: "https://github.com/brunolopezx/elan-store",
    demo: "https://elan-store-tan.vercel.app",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600",
    color: "#1A1208"
  },
  {
    id: 2,
    title: "Don Pedro",
    category: {
      es: "Landing / Restaurante",
      en: "Landing / Restaurant"
    },
    description: {
      es: "Landing page para un bodegón porteño con menú interactivo, sistema de reservas con validación, galería con lightbox y carrusel de reseñas.",
      en: "Landing page for an Argentine restaurant with interactive menu, reservation system with validation, lightbox gallery and reviews carousel."
    },
    techs: ["React", "Tailwind CSS", "Framer Motion", "React Hook Form"],
    github: "https://github.com/brunolopezx/don-pedro",
    demo: "https://don-pedro-beta.vercel.app",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
    color: "#0F0C07"
  },
  {
    id: 3,
    title: "VISTA Propiedades",
    category: {
      es: "Plataforma Inmobiliaria",
      en: "Real Estate Platform"
    },
    description: {
      es: "Plataforma inmobiliaria con catálogo de propiedades, filtros múltiples, galería fullscreen, calculadora de hipoteca interactiva y formulario de consulta.",
      en: "Real estate platform with property catalog, multiple filters, fullscreen gallery, interactive mortgage calculator and contact form."
    },
    techs: ["React", "Tailwind CSS", "Framer Motion", "React Hook Form"],
    github: "https://github.com/brunolopezx/vista-propiedades",
    demo: "https://vista-propiedades.vercel.app",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    color: "#0A1A0F"
  }
]

// Proyecto en desarrollo: se muestra aparte, debajo de la grilla de proyectos.
// No lleva link a GitHub porque el código es privado.
export const inProgressProject = {
  title: "Pura Cantera",
  category: {
    es: "Juego web · En desarrollo",
    en: "Web game · In development"
  },
  description: {
    es: "Juego de modo carrera de fútbol: creás a tu jugador, elegís su camino desde las inferiores hasta el retiro y vivís cada temporada con decisiones, prensa, hinchada y vestuario. Las finales y los torneos de selección se juegan con minijuegos de habilidad (timing, reacción, precisión, memoria y secuencias).",
    en: "Football career-mode game: create your player, shape their path from the youth ranks to retirement and live every season through decisions, press, fans and the locker room. Finals and international tournaments are played through skill-based minigames (timing, reaction, precision, memory and sequences)."
  },
  highlights: {
    es: ["Reputación con 4 facciones", "Torneos Mundial / Copa América / Eurocopa", "Economía, tienda y logros"],
    en: ["4-faction reputation system", "World Cup / Copa América / Euro tournaments", "Economy, shop and achievements"]
  },
  techs: ["React", "TypeScript", "Vite", "Zustand"],
  demo: "https://www.puracantera.online",
    logo: puraCanteraLogo
}