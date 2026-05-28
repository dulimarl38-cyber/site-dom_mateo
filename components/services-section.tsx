"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"

const services = [
  {
    title: "Corte Masculino",
    description: "Cortes precisos e modernos adaptados ao seu estilo pessoal.",
    price: "R$ 60",
    duration: "45 min",
  },
  {
    title: "Barba",
    description: "Modelagem e tratamento completo para uma barba impecável.",
    price: "R$ 45",
    duration: "30 min",
  },
  {
    title: "Corte + Barba",
    description: "O combo perfeito para uma transformação completa.",
    price: "R$ 90",
    duration: "1h 15min",
    featured: true,
  },
  {
    title: "Pigmentação",
    description: "Técnica avançada para cobertura de fios brancos.",
    price: "R$ 80",
    duration: "45 min",
  },
  {
    title: "Sobrancelha",
    description: "Design e modelagem para um olhar mais marcante.",
    price: "R$ 25",
    duration: "15 min",
  },
  {
    title: "Produtos Premium",
    description: "Linha exclusiva de produtos para cuidados masculinos.",
    price: "Consulte",
    duration: "-",
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="servicos" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px gold-line" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 blur-[100px] -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-primary/5 blur-[100px] translate-x-1/2" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20 lg:mb-28"
        >
          <span className="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-primary mb-6">
            <span className="w-8 h-px bg-primary" />
            Nossos Serviços
          </span>
          <h2 className="font-serif text-4xl lg:text-6xl xl:text-7xl tracking-tight mb-8">
            <span className="gradient-text">Excelência</span> em{" "}
            <br className="hidden lg:block" />
            cada detalhe
          </h2>
          <p className="text-muted-foreground text-lg lg:text-xl max-w-xl leading-relaxed">
            Serviços premium desenvolvidos para homens que valorizam qualidade, estilo e atenção aos detalhes.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href="#agendar" className="block group h-full">
                <div className={`relative h-full p-8 lg:p-10 bg-card transition-all duration-700 ${
                  service.featured 
                    ? "border border-primary/30 bg-gradient-to-br from-primary/5 to-transparent" 
                    : "border border-transparent hover:border-primary/20"
                }`}>
                  {/* Featured badge */}
                  {service.featured && (
                    <div className="absolute top-0 right-0 px-4 py-1.5 bg-primary text-primary-foreground text-[9px] tracking-[0.2em] uppercase">
                      Popular
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex flex-col h-full">
                    {/* Title and price */}
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-serif text-xl lg:text-2xl text-foreground group-hover:text-primary transition-colors duration-500">
                        {service.title}
                      </h3>
                      <span className="text-2xl lg:text-3xl font-light text-primary stat-number">
                        {service.price}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                      {service.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-6 border-t border-border/50">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                        {service.duration}
                      </span>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-primary transition-colors duration-500 flex items-center gap-2">
                        Agendar
                        <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* Hover line */}
                  <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
