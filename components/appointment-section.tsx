"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Calendar, Clock, User, Phone, ChevronDown, Check } from "lucide-react"

const services = [
  "Corte Masculino",
  "Barba",
  "Corte + Barba",
  "Pigmentação",
  "Sobrancelha",
]

const barbers = [
  "Matheus Barros",
  "Cubano",
]

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
]

export function AppointmentSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: "",
    service: "",
    barber: "",
    date: "",
    time: "",
    whatsapp: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section id="agendar" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px gold-line" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-primary mb-6">
              <span className="w-8 h-px bg-primary" />
              Agendamento
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight mb-8 leading-tight">
              Reserve seu{" "}
              <span className="gradient-text">horário</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
              Agende seu atendimento de forma rápida e prática. Escolha o serviço, 
              barbeiro e horário que melhor se adequam à sua rotina.
            </p>

            {/* Info cards */}
            <div className="space-y-4">
              {[
                { 
                  icon: Clock, 
                  title: "Horário de Funcionamento", 
                  desc: "Ter a Sex: 9h às 20h | Sáb: 9h às 18h | Dom: 9h às 14h" 
                },
                { 
                  icon: Phone, 
                  title: "Atendimento via WhatsApp", 
                  desc: "(11) 99999-9999 - Resposta em até 30 min" 
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-5 p-6 bg-card border border-border/50 hover:border-primary/30 transition-colors duration-500"
                >
                  <div className="w-12 h-12 flex items-center justify-center border border-primary/30 shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-1 tracking-wide">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-6 mt-10 pt-10 border-t border-border/50"
            >
              <div className="text-center">
                <span className="block text-2xl font-serif text-primary stat-number">4.9</span>
                <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground">Google</span>
              </div>
              <div className="w-px h-10 bg-border/50" />
              <div className="text-center">
                <span className="block text-2xl font-serif text-primary stat-number">500+</span>
                <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground">Reviews</span>
              </div>
              <div className="w-px h-10 bg-border/50" />
              <div className="text-center">
                <span className="block text-2xl font-serif text-primary stat-number">98%</span>
                <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground">Satisfação</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="p-8 lg:p-10 bg-card border border-border/50 relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent" />
              <div className="absolute top-0 right-0 w-px h-20 bg-gradient-to-b from-primary/50 to-transparent" />
              <div className="absolute top-0 right-0 h-px w-20 bg-gradient-to-l from-primary/50 to-transparent" />
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center border border-primary">
                    <Check className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-3xl mb-4">Agendamento Confirmado</h3>
                  <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                    Você receberá uma confirmação via WhatsApp em breve. Aguardamos você!
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({ name: "", service: "", barber: "", date: "", time: "", whatsapp: "" })
                    }}
                    className="text-sm text-primary hover:underline underline-offset-4"
                  >
                    Fazer novo agendamento
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-6">
                  <div className="mb-8">
                    <h3 className="font-serif text-2xl mb-2">Agende Online</h3>
                    <p className="text-sm text-muted-foreground">
                      Preencha os campos abaixo para reservar seu horário
                    </p>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3">
                      Nome completo
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-input border border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                        placeholder="Seu nome"
                      />
                    </div>
                  </div>

                  {/* Service & Barber */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3">
                        Serviço
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-4 bg-input border border-border/50 text-foreground focus:border-primary focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        >
                          <option value="">Selecione</option>
                          {services.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3">
                        Barbeiro
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={formData.barber}
                          onChange={(e) => setFormData({ ...formData, barber: e.target.value })}
                          className="w-full px-4 py-4 bg-input border border-border/50 text-foreground focus:border-primary focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        >
                          <option value="">Selecione</option>
                          {barbers.map((b) => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3">
                        Data
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full pl-12 pr-4 py-4 bg-input border border-border/50 text-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3">
                        Horário
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <select
                          required
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full pl-12 pr-10 py-4 bg-input border border-border/50 text-foreground focus:border-primary focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        >
                          <option value="">Selecione</option>
                          {timeSlots.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3">
                      WhatsApp
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-input border border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors duration-300"
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-luxury w-full py-4 bg-primary text-primary-foreground text-[11px] font-medium tracking-[0.25em] uppercase transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden mt-8"
                  >
                    <span className={`relative z-10 ${isSubmitting ? "opacity-0" : ""}`}>
                      Confirmar Agendamento
                    </span>
                    {isSubmitting && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-5 h-5 border border-primary-foreground border-t-transparent animate-spin" />
                      </div>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
