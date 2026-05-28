"use client"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react"
import { X } from "lucide-react"

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop",
    alt: "Interior barbearia premium",
    category: "Ambiente",
  },
  {
    src: "https://res.cloudinary.com/dhhge6bde/image/upload/v1779993379/ChatGPT_Image_28_de_mai._de_2026_15_36_02_niwkup.png",
    alt: "Corte fade premium",
    category: "Cortes",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
    alt: "Barba sendo feita",
    category: "Barba",
  },
  {
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop",
    alt: "Detalhe do corte",
    category: "Cortes",
  },
  {
    src: "https://images.unsplash.com/photo-1634302086887-13b5281d7431?q=80&w=1974&auto=format&fit=crop",
    alt: "Produtos premium",
    category: "Produtos",
  },
  {
    src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?q=80&w=2070&auto=format&fit=crop",
    alt: "Ambiente sofisticado",
    category: "Ambiente",
  },
]

export function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="galeria" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px gold-line" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20"
        >
          <div>
            <span className="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-primary mb-6">
              <span className="w-8 h-px bg-primary" />
              Galeria
            </span>
            <h2 className="font-serif text-4xl lg:text-6xl xl:text-7xl tracking-tight">
              Nosso <span className="gradient-text">espaço</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md lg:text-right">
            Um ambiente projetado para proporcionar a melhor experiência em cuidados masculinos.
          </p>
        </motion.div>

        {/* Gallery grid - Masonry-like layout */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {galleryImages.map((image, index) => {
            // Create varied heights for visual interest
            const isLarge = index === 0 || index === 3
            
            return (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative overflow-hidden cursor-pointer group ${
                  isLarge ? "row-span-2" : ""
                }`}
                onClick={() => setSelectedImage(image.src)}
              >
                <div className={`relative w-full ${isLarge ? "h-full min-h-[400px] lg:min-h-[600px]" : "aspect-square"}`}>
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${image.src}')` }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-all duration-500" />
                  
                  {/* Category tag */}
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <span className="px-3 py-1 text-[9px] tracking-[0.15em] uppercase text-primary border border-primary/50 bg-background/80 backdrop-blur-sm">
                      {image.category}
                    </span>
                  </div>
                  
                  {/* View button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-14 h-14 flex items-center justify-center border border-primary text-primary">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Border */}
                <div className="absolute inset-0 border border-border/30 group-hover:border-primary/30 transition-colors duration-500 pointer-events-none" />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/98 backdrop-blur-xl p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-colors duration-300"
            >
              <X className="w-5 h-5" />
            </motion.button>
            
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={selectedImage}
              alt="Gallery image"
              className="max-w-[90vw] max-h-[85vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
