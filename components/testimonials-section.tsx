"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Carlos Eduardo",
    role: "Cliente desde 2021",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    text: "A Dom Mateo elevou minha experiência de cuidados pessoais para outro nível. O ambiente é impecável e os profissionais são verdadeiros artistas. Nunca mais fui em outra barbearia.",
    rating: 5,
  },
  {
    name: "Fernando Lima",
    role: "Cliente desde 2022",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
    text: "Profissionalismo e qualidade excepcionais. Cada visita é uma experiência única. O Lucas entende exatamente o que preciso e sempre supera minhas expectativas.",
    rating: 5,
  },
  {
    name: "Ricardo Alves",
    role: "Cliente desde 2023",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
    text: "Descobri a Dom Mateo por indicação e me tornei cliente fiel. O atendimento VIP, os produtos de qualidade e o resultado final são incomparáveis.",
    rating: 5,
  },
  {
    name: "Bruno Santos",
    role: "Cliente desde 2020",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
    text: "A melhor barbearia que já conheci. O ambiente é sofisticado, o atendimento é impecável e o resultado sempre perfeito. Recomendo de olhos fechados.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="depoimentos" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px gold-line" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 blur-[200px] rounded-full" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <span className="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-primary mb-6">
            <span className="w-8 h-px bg-primary" />
            Depoimentos
            <span className="w-8 h-px bg-primary" />
          </span>
          <h2 className="font-serif text-4xl lg:text-6xl xl:text-7xl tracking-tight mb-8">
            O que dizem nossos <span className="gradient-text">clientes</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A satisfação dos nossos clientes é a nossa maior recompensa e motivação.
          </p>
        </motion.div>

        {/* Testimonials carousel */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main testimonial */}
            <div className="relative p-10 lg:p-16 bg-card border border-border/50">
              {/* Quote icon */}
              <Quote className="absolute top-8 right-8 w-16 h-16 text-primary/10" />
              
              {/* Decorative corner */}
              <div className="absolute top-0 left-0 w-px h-16 bg-gradient-to-b from-primary/50 to-transparent" />
              <div className="absolute top-0 left-0 h-px w-16 bg-gradient-to-r from-primary/50 to-transparent" />
              
              <div className="relative">
                {/* Stars */}
                <div className="flex gap-1.5 mb-8">
                  {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Text */}
                <motion.p
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-xl lg:text-2xl text-foreground leading-relaxed mb-10 font-light"
                >
                  &quot;{testimonials[currentIndex].text}&quot;
                </motion.p>

                {/* Author */}
                <motion.div
                  key={`author-${currentIndex}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-center gap-5"
                >
                  <div 
                    className="w-16 h-16 bg-cover bg-center border border-primary/30"
                    style={{ backgroundImage: `url('${testimonials[currentIndex].image}')` }}
                  />
                  <div>
                    <h4 className="text-lg font-medium text-foreground">{testimonials[currentIndex].name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {/* Dots */}
              <div className="flex gap-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-px transition-all duration-500 ${
                      index === currentIndex 
                        ? "w-10 bg-primary" 
                        : "w-6 bg-border hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-12 h-12 flex items-center justify-center border border-border/50 hover:border-primary hover:text-primary transition-all duration-300"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-12 h-12 flex items-center justify-center border border-border/50 hover:border-primary hover:text-primary transition-all duration-300"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20"
        >
          {[
            { stat: "500+", label: "Avaliações 5 estrelas" },
            { stat: "98%", label: "Taxa de satisfação" },
            { stat: "4.9", label: "Nota no Google" },
            { stat: "85%", label: "Clientes recorrentes" },
          ].map((item, index) => (
            <motion.div 
              key={item.label} 
              className="text-center p-8 border border-border/30 hover:border-primary/30 transition-colors duration-500"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
            >
              <span className="block text-4xl lg:text-5xl font-serif text-primary mb-2 stat-number">{item.stat}</span>
              <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
