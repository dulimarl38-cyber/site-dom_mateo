"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { useRef } from "react"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  return (
    <section ref={containerRef} className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background with parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop')`,
          }}
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      {/* Noise texture */}
      <div className="absolute inset-0 noise pointer-events-none" />

      {/* Animated gold accent lines */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1, ease: [0.4, 0, 0.2, 1] }}
        className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent origin-center"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1.2, ease: [0.4, 0, 0.2, 1] }}
        className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent origin-center"
      />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        {/* Small label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-3 text-[10px] lg:text-[11px] tracking-[0.4em] uppercase text-primary">
            <span className="w-8 h-px bg-primary" />
            Premium Grooming
            <span className="w-8 h-px bg-primary" />
          </span>
        </motion.div>

        {/* Main title */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] tracking-tight leading-none mb-4"
          >
            <span className="gradient-gold">Dom Mateo</span>
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex items-center justify-center gap-4 mb-10"
          >
            <span className="w-12 h-px bg-gradient-to-r from-transparent to-primary/50" />
            <span className="text-sm md:text-base tracking-[0.5em] uppercase text-muted-foreground font-light">
              Barbearia
            </span>
            <span className="w-12 h-px bg-gradient-to-l from-transparent to-primary/50" />
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground font-light tracking-wide max-w-xl mx-auto mb-14"
        >
          Estilo, presença e excelência em cada detalhe.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <Link
            href="#agendar"
            className="btn-luxury group w-full sm:w-auto px-10 py-4 bg-primary text-primary-foreground text-[11px] font-medium tracking-[0.25em] uppercase transition-all duration-500"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              Agendar Horário
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
          <Link
            href="https://wa.me/5511999999999"
            target="_blank"
            className="group w-full sm:w-auto px-10 py-4 border border-primary/30 text-foreground text-[11px] font-medium tracking-[0.25em] uppercase hover:border-primary hover:bg-primary/5 transition-all duration-500"
          >
            <span className="flex items-center justify-center gap-3">
              <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-primary/50 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Side elements */}
      <div className="absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <span className="text-[9px] tracking-[0.3em] text-muted-foreground [writing-mode:vertical-lr] rotate-180">
          EST. 2020
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <span className="text-[9px] tracking-[0.3em] text-muted-foreground [writing-mode:vertical-lr]">
          SÃO PAULO
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>
    </section>
  )
}
