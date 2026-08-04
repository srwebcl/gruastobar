// -----------------------------------------------------------------------------
// FUENTE ÚNICA DE VERDAD DEL NEGOCIO
// Cambia estos datos aquí y se actualizan en todo el sitio automáticamente.
// -----------------------------------------------------------------------------

export const business = {
  name: "Grúas Tobar",
  legalContact: "Félix Tobar Aguirre",
  tagline: "Grúas 24 Horas en La Serena y Coquimbo",
  description:
    "Servicio de grúas de emergencia 24/7 en La Serena y Coquimbo. Asistencia inmediata, traslado de vehículos y rescates. Respuesta rápida, llegamos donde estés.",

  // Contacto — usados para tel:, wa.me, mailto y JSON-LD
  phoneDisplay: "+56 9 5798 0852",
  phoneTel: "+56957980852",
  whatsappNumber: "56957980852",
  whatsappMessage:
    "Hola, necesito una grúa urgente. Mi ubicación es: ",
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  email: "gruastobar@gmail.com",

  // Cobertura
  region: "Región de Coquimbo",
  cities: ["La Serena", "Coquimbo"],
  communes: [
    "La Serena",
    "Coquimbo",
    "La Serena centro",
    "Peñuelas",
    "Las Compañías",
    "Tierras Blancas",
    "Ruta 5 Norte",
    "El Sauce",
  ],

  // Redes
  social: {
    facebook: "https://www.facebook.com/gruastobar.service/",
    instagram: "https://www.instagram.com/gruas_tobar_coquimbo/",
    google: "https://share.google/o3zvmVaRiTYXew2gt",
  },

  // SEO / Open Graph
  siteUrl: "https://gruastobar.cl",
  ogImage: "/og-image.jpg",
} as const;

export const services = [
  {
    id: "asistencia-inmediata",
    title: "Asistencia Inmediata",
    short: "Vehículo varado, choque o accidente",
    description:
      "Vamos de forma inmediata a asistirte ante una emergencia en la vía: vehículo detenido, accidente o falla mecánica. Cobertura en La Serena, Coquimbo y alrededores.",
  },
  {
    id: "traslado",
    title: "Traslado de Automóviles",
    short: "Grúa cama, programada o inmediata",
    description:
      "Trasladamos tu vehículo con grúa cama a donde lo necesites, de forma programada o inmediata, con el cuidado que merece tu auto.",
  },
  {
    id: "rescates",
    title: "Rescates Vehiculares",
    short: "Grúa de levante para casos difíciles",
    description:
      "Acudimos donde nos necesites para rescatar tu vehículo: caídas de camino, atollamientos y maniobras de levante especializadas.",
  },
] as const;

export const trustPoints = [
  "Disponibles las 24 horas, los 7 días",
  "Cobertura en La Serena y Coquimbo",
  "Grúa cama y grúa de levante",
  "Atención directa, sin intermediarios",
] as const;
