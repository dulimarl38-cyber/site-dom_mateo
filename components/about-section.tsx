"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const stats = [
  { value: "5+", label: "Anos de Experiência" },
  { value: "10k+", label: "Clientes Atendidos" },
  { value: "4.9", label: "Avaliação Google" },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="sobre" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px gold-line" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 blur-[120px]" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center reveal-image"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/20" />
              </div>
              
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-primary/20 -z-10" />
              
              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-8 -right-8 lg:-right-12 p-6 lg:p-8 glass-gold"
              >
                <div className="flex items-center gap-6 lg:gap-8">
                  {stats.map((stat, index) => (
                    <div key={stat.label} className="text-center">
                      <span className="block text-3xl lg:text-4xl font-serif text-primary stat-number">
                        {stat.value}
                      </span>
                      <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground mt-1 block">
                        {stat.label.split(" ")[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="lg:col-span-7 lg:pl-12 order-1 lg:order-2"
          >
            <span className="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-primary mb-6">
              <span className="w-8 h-px bg-primary" />
              Nossa História
            </span>
            
            <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl tracking-tight mb-10 leading-tight">
              Mais que uma barbearia,{" "}
              <span className="gradient-text">uma experiência</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed text-base lg:text-lg mb-12">
              <p>
                A Dom Mateo Barbearia nasceu da paixão por transformar o simples ato de 
                cortar cabelo em uma experiência premium. Cada detalhe do nosso espaço foi 
                pensado para proporcionar conforto, elegância e excelência.
              </p>
              <p>
                Nossos barbeiros são especialistas altamente treinados, dedicados a entender 
                seu estilo pessoal e entregar resultados que superam expectativas.
              </p>
            </div>

            {/* Features grid */}
            <div className="grid grid-cols-2 gap-6 lg:gap-8">
              {[
                { title: "Ambiente Premium", desc: "Design exclusivo e sofisticado" },
                { title: "Atendimento VIP", desc: "Experiência personalizada" },
                { title: "Produtos Importados", desc: "Marcas de alta qualidade" },
                { title: "Agenda Flexível", desc: "Horários que cabem na sua rotina" },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="group"
                >
                  <div className="relative pl-6 border-l border-primary/30 group-hover:border-primary transition-colors duration-500">
                    <h4 className="text-sm font-medium text-foreground mb-1 tracking-wide">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {feature.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
