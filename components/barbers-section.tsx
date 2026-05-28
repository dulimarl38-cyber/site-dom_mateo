"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"

const barbers = [
  {
    name: "Matheus Cavalcanti",
    role: "Fundador & Master Barber",
    specialty: "Cortes Clássicos",
    image: "https://res.cloudinary.com/dhhge6bde/image/upload/v1779992364/mateus_barbeiro._foto_prof_lsinbq.png",
    instagram: "dom_mateo"
  },
  {
    name: "Rafael Cubano",
    role: "Senior Barber",
    specialty: "Fade & Degradê",
    image: "https://res.cloudinary.com/dhhge6bde/image/upload/v1779992376/foto_profissional_barbeiro_je4d41.png",
  
  },
]

export function BarbersSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="barbeiros" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px gold-line" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 lg:mb-28"
        >
          <span className="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-primary mb-6">
            <span className="w-8 h-px bg-primary" />
            Nossa Equipe
            <span className="w-8 h-px bg-primary" />
          </span>
          <h2 className="font-serif text-4xl lg:text-6xl xl:text-7xl tracking-tight mb-8">
            Conheça os <span className="gradient-text">mestres</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Profissionais dedicados que transformam cada atendimento em uma obra de arte.
          </p>
        </motion.div>

        {/* Barbers grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {barbers.map((barber, index) => (
            <motion.div
              key={barber.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative overflow-hidden bg-card">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${barber.image}')` }}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80" />
                  
                  {/* Gold accent on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  {/* Role tag */}
                  <span className="inline-block px-3 py-1 text-[9px] tracking-[0.15em] uppercase text-primary border border-primary/30 mb-4">
                    {barber.role}
                  </span>
                  
                  <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-1">
                    {barber.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {barber.specialty}
                  </p>
                  
                  {/* Instagram link */}
                  <Link
                    href={`https://instagram.com/${barber.instagram}`}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    @{barber.instagram}
                  </Link>
                </div>

                {/* Border */}
                <div className="absolute inset-0 border border-border/50 group-hover:border-primary/30 transition-colors duration-700 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
