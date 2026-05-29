// Site configuration for Dom Mateo Barbearia
// This file can be extended to use a database/CMS in the future

export const siteConfig = {
  name: "Dom Mateo Barbearia",
  tagline: "Estilo, presença e excelência em cada detalhe.",
  description: "Barbearia premium masculina. Cortes de cabelo, barba, pigmentação e tratamentos exclusivos.",
  
  contact: {
    phone: "(11) 98251-9919",
    whatsapp: "5511982519919",
    email: "contato@dommateo.com.br",
    instagram: "@dom_mateo",
  },
  
  address: {
    street: "Av. Tenente Laudelino",
    number: "880A",
    city: "São Paulo",
    state: "SP",
    zipCode: "08060-065",
    full: "Av. Tenente Laudelino, 880A, São Paulo - SP, 01310-100",
    googleMapsUrl: "https://maps.app.goo.gl/ozvBPiWk8ETKMxxQ6",
  },
  
  workingHours: {
    monday: { open: "", close: "", isOpen: false },
    tuesday: { open: "09:00", close: "20:00", isOpen: true },
    wednesday: { open: "09:00", close: "20:00", isOpen: true },
    thursday: { open: "09:00", close: "20:00", isOpen: true },
    friday: { open: "09:00", close: "20:00", isOpen: true },
    saturday: { open: "09:00", close: "18:00", isOpen: true },
    sunday: { open: "09:00", close: "14:00", isOpen: true },
  },
  
  social: {
    instagram: "https://instagram.com/dom_mateo",
    whatsapp: "https://wa.me/5511982519919",
  },
  
  meta: {
    title: "Dom Mateo Barbearia | Estilo, Presença e Excelência",
    description: "Barbearia premium masculina em São Paulo. Cortes de cabelo, barba, pigmentação e tratamentos exclusivos. Agende seu horário.",
    keywords: ["barbearia", "corte masculino", "barba", "barbearia premium", "Dom Mateo", "São Paulo"],
    ogImage: "/og-image.jpg",
  },
} as const

export const services = [
  {
    id: "corte-masculino",
    name: "Corte Masculino",
    description: "Cortes precisos e modernos adaptados ao seu estilo pessoal.",
    price: 40,
    duration: 45,
    icon: "Scissors",
  },
  {
    id: "barba",
    name: "Barba",
    description: "Modelagem e tratamento completo para uma barba impecável.",
    price: 30,
    duration: 30,
    icon: "Sparkles",
  },
  {
    id: "corte-barba",
    name: "Corte + Barba",
    description: "O combo perfeito para uma transformação completa.",
    price: 50,
    duration: 75,
    icon: "Star",
  },
  {
    id: "pigmentacao",
    name: "Pigmentação",
    description: "Técnica avançada para cobertura de fios brancos.",
    price: 40,
    duration: 60,
    icon: "Gem",
  },
  {
    id: "sobrancelha",
    name: "Sobrancelha",
    description: "Design e modelagem para um olhar mais marcante.",
    price: 25,
    duration: 15,
    icon: "Users",
  },
  {
    id: "produtos",
    name: "Produtos Premium",
    description: "Linha exclusiva de produtos para cuidados masculinos.",
    price: 0,
    duration: 0,
    icon: "Package",
  },
] as const

export const barbers = [
  
  {
    id: "Rafael-cubano",
    name: "Rafael Cubano",
    specialty: "Cortes Modernos & Desenhos",
    bio: "Criativo e inovador, especialista em cortes únicos.",
    image: "https://res.cloudinary.com/dhhge6bde/image/upload/v1779992376/foto_profissional_barbeiro_je4d41.png",
    instagram: "@dom_mateo",
    services: ["corte-masculino", "corte-barba", "sobrancelha"],
  },
  {
    id: "Matheus-Cavalcanti",
    name: "Matheus Cavalcanti",
    specialty: "Fundador & Master Barber",
    bio: "Fundador da Dom Mateo, mais de 10 anos de experiência.",
    image: "ttps://res.cloudinary.com/dhhge6bde/image/upload/v1779992364/mateus_barbeiro._foto_prof_lsinbq.png",
    instagram: "@dom_mateo",
    services: ["corte-masculino", "barba", "corte-barba", "pigmentacao", "sobrancelha"],
  },
] as const

export const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
] as const
