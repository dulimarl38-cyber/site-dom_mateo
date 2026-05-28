// Site configuration for Dom Mateo Barbearia
// This file can be extended to use a database/CMS in the future

export const siteConfig = {
  name: "Dom Mateo Barbearia",
  tagline: "Estilo, presença e excelência em cada detalhe.",
  description: "Barbearia premium masculina. Cortes de cabelo, barba, pigmentação e tratamentos exclusivos.",
  
  contact: {
    phone: "(11) 99999-9999",
    whatsapp: "5511999999999",
    email: "contato@dommateo.com.br",
    instagram: "@dommateo.barbearia",
  },
  
  address: {
    street: "Av. Paulista",
    number: "1000",
    complement: "Sala 201",
    neighborhood: "Bela Vista",
    city: "São Paulo",
    state: "SP",
    zipCode: "01310-100",
    full: "Av. Paulista, 1000 - Sala 201, Bela Vista, São Paulo - SP, 01310-100",
    googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975776069927!2d-46.65499492378673!3d-23.56194567871972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1709654321098!5m2!1spt-BR!2sbr",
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
    instagram: "https://instagram.com/dommateo.barbearia",
    whatsapp: "https://wa.me/5511999999999",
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
    price: 60,
    duration: 45,
    icon: "Scissors",
  },
  {
    id: "barba",
    name: "Barba",
    description: "Modelagem e tratamento completo para uma barba impecável.",
    price: 45,
    duration: 30,
    icon: "Sparkles",
  },
  {
    id: "corte-barba",
    name: "Corte + Barba",
    description: "O combo perfeito para uma transformação completa.",
    price: 90,
    duration: 75,
    icon: "Star",
  },
  {
    id: "pigmentacao",
    name: "Pigmentação",
    description: "Técnica avançada para cobertura de fios brancos.",
    price: 80,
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
    id: "lucas-mendes",
    name: "Lucas Mendes",
    specialty: "Cortes Clássicos & Fade",
    bio: "Especialista em cortes clássicos e degradês precisos.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    instagram: "@lucasmendes.barber",
    services: ["corte-masculino", "corte-barba", "sobrancelha"],
  },
  {
    id: "rafael-costa",
    name: "Rafael Costa",
    specialty: "Barba & Tratamentos",
    bio: "Mestre em modelagem de barba e tratamentos capilares.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
    instagram: "@rafaelcosta.barber",
    services: ["barba", "corte-barba", "pigmentacao"],
  },
  {
    id: "andre-silva",
    name: "André Silva",
    specialty: "Cortes Modernos & Desenhos",
    bio: "Criativo e inovador, especialista em cortes únicos.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
    instagram: "@andresilva.barber",
    services: ["corte-masculino", "corte-barba", "sobrancelha"],
  },
  {
    id: "mateo-oliveira",
    name: "Mateo Oliveira",
    specialty: "Fundador & Master Barber",
    bio: "Fundador da Dom Mateo, mais de 10 anos de experiência.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
    instagram: "@mateo.barber",
    services: ["corte-masculino", "barba", "corte-barba", "pigmentacao", "sobrancelha"],
  },
] as const

export const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
] as const
