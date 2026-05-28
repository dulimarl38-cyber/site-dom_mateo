// Types for Dom Mateo Barbearia

// ============================================
// User & Authentication Types
// ============================================

export type UserRole = "admin" | "barber" | "customer"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  phone?: string
  createdAt: Date
  updatedAt: Date
}

export interface AuthSession {
  user: User
  accessToken: string
  expiresAt: Date
}

// ============================================
// Barber Types
// ============================================

export interface Barber {
  id: string
  userId: string
  name: string
  specialty: string
  bio?: string
  image: string
  instagram?: string
  isActive: boolean
  services: string[]
  workingHours: WorkingHours[]
  createdAt: Date
  updatedAt: Date
}

export interface WorkingHours {
  dayOfWeek: number // 0 = Sunday, 6 = Saturday
  startTime: string // "09:00"
  endTime: string // "20:00"
  isAvailable: boolean
}

// ============================================
// Service Types
// ============================================

export interface Service {
  id: string
  name: string
  description: string
  price: number
  duration: number // in minutes
  icon?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// ============================================
// Appointment Types
// ============================================

export type AppointmentStatus = 
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "no_show"

export interface Appointment {
  id: string
  customerId: string
  customerName: string
  customerPhone: string
  barberId: string
  barberName: string
  serviceId: string
  serviceName: string
  servicePrice: number
  date: Date
  time: string
  status: AppointmentStatus
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface AppointmentFormData {
  name: string
  service: string
  barber: string
  date: string
  time: string
  whatsapp: string
}

// ============================================
// Financial Types
// ============================================

export type TransactionType = "income" | "expense"
export type PaymentMethod = "cash" | "credit" | "debit" | "pix" | "other"

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  description: string
  category: string
  appointmentId?: string
  barberId?: string
  paymentMethod?: PaymentMethod
  date: Date
  createdAt: Date
  updatedAt: Date
}

export interface FinancialSummary {
  totalIncome: number
  totalExpenses: number
  netProfit: number
  appointmentsCount: number
  averageTicket: number
  period: {
    start: Date
    end: Date
  }
}

// ============================================
// Gallery Types
// ============================================

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category?: string
  order: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// ============================================
// Testimonial Types
// ============================================

export interface Testimonial {
  id: string
  customerName: string
  customerImage?: string
  customerRole?: string
  text: string
  rating: number
  isApproved: boolean
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// ============================================
// Content/CMS Types
// ============================================

export interface SiteContent {
  id: string
  key: string
  value: string
  type: "text" | "html" | "image" | "json"
  updatedAt: Date
}

export interface SiteSettings {
  businessName: string
  tagline: string
  description: string
  phone: string
  whatsapp: string
  email: string
  instagram: string
  address: {
    street: string
    number: string
    complement?: string
    neighborhood: string
    city: string
    state: string
    zipCode: string
  }
  workingHours: {
    [key: string]: {
      open: string
      close: string
      isOpen: boolean
    }
  }
  googleMapsUrl: string
  metaTitle: string
  metaDescription: string
}

// ============================================
// Analytics Types
// ============================================

export interface DashboardStats {
  todayAppointments: number
  weekAppointments: number
  monthRevenue: number
  averageRating: number
  topBarber: {
    id: string
    name: string
    appointmentsCount: number
  }
  topService: {
    id: string
    name: string
    count: number
  }
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
