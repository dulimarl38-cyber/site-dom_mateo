"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { MapPin, Phone, Clock } from "lucide-react"

const footerLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre Nós" },
  { href: "#barbeiros", label: "Equipe" },
  { href: "#galeria", label: "Galeria" },
  { href: "#agendar", label: "Agendar" },
]

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer id="contato" className="relative overflow-hidden" ref={ref}>
      {/* Gold line */}
      <div className="w-full h-px gold-line" />
      
      {/* Map section */}
      <div className="h-[350px] lg:h-[450px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7317.5239284792315!2d-46.45966014657791!3d-23.50508180980662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce61080ca4bd43%3A0x7b624d441b836fde!2sDom%20Mateo%20-%20Barbearia!5e0!3m2!1spt-BR!2sbr!4v1779995333520!5m2!1spt-BR!2sbr"
          width="600"
          height="450"
          style={{border:0}}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localização Dom Mateo Barbearia"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30 pointer-events-none" />
        
        {/* Floating location card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="absolute bottom-8 left-6 lg:left-12 p-6 lg:p-8 glass-gold max-w-sm"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 flex items-center justify-center border border-primary/30 shrink-0">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-1">Localização</h4>
              <p className="text-sm text-muted-foreground">
                Av. Tenente Laudelino, 880A<br />
                Vila Jacuí, São Paulo - SP
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main footer content */}
      <div className="bg-card">
        <div className="container mx-auto px-6 lg:px-12 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <Link href="/" className="block mb-8">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 flex items-center justify-center">
                    <div className="absolute inset-0 border border-primary/30 rotate-45" />
                    <span className="font-serif text-lg text-primary">D</span>
                  </div>
                  <div>
                    <span className="block text-xl font-serif tracking-[0.15em]">DOM MATEO</span>
                    <span className="block text-[9px] tracking-[0.4em] text-muted-foreground uppercase">
                      Barbearia Premium
                    </span>
                  </div>
                </div>
              </Link>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm">
                Estilo, presença e excelência em cada detalhe. 
                Uma experiência premium de cuidados masculinos desde 2020.
              </p>
              
              {/* Social links */}
              <div className="flex gap-3">
                <Link
                  href="https://www.instagram.com/dom_mateo?igsh=MXN6ZDhhYTZtNG9yNA%3D%3D"
                  target="_blank"
                  className="w-11 h-11 flex items-center justify-center border border-border/50 hover:border-primary hover:text-primary transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </Link>
                <Link
                  href="https://wa.me/5511982519919"
                  target="_blank"
                  className="w-11 h-11 flex items-center justify-center border border-border/50 hover:border-primary hover:text-primary transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </Link>
              </div>
            </motion.div>

            {/* Quick links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <h4 className="text-[10px] font-medium tracking-[0.2em] uppercase mb-6 text-foreground">Links</h4>
              <ul className="space-y-4">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h4 className="text-[10px] font-medium tracking-[0.2em] uppercase mb-6 text-foreground">Contato</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <Link href="tel:+5511982519919" className="hover:text-primary transition-colors">
                    (11) 98251-9919
                  </Link>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    Av. Tenente Laudelino, 880A<br />
                    São Paulo - SP
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-3"
            >
              <h4 className="text-[10px] font-medium tracking-[0.2em] uppercase mb-6 text-foreground">Horários</h4>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>
                    <span className="text-foreground">Terça a Sexta</span><br />
                    9h às 20h
                  </p>
                  <p>
                    <span className="text-foreground">Sábado</span><br />
                    9h às 18h
                  </p>
                  <p>
                    <span className="text-foreground">Domingo</span><br />
                    9h às 14h
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/30">
          <div className="container mx-auto px-6 lg:px-12 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-muted-foreground tracking-wide">
              <p>© 2024 Dom Mateo Barbearia. Todos os direitos reservados.</p>
              <div className="flex gap-8">
                <Link href="#" className="hover:text-primary transition-colors duration-300">
                  Política de Privacidade
                </Link>
                <Link href="#" className="hover:text-primary transition-colors duration-300">
                  Termos de Uso
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
