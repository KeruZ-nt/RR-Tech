import { motion } from 'framer-motion';

export function Promesa() {
  return (
    <section className="bg-[#05111c] relative overflow-hidden border-t border-rr-silver/10 py-20 lg:py-32">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-rr-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center relative">
          {/* Giant Decorative Quote Mark */}
          <span className="absolute -top-16 left-1/2 -translate-x-1/2 text-[15rem] leading-none font-serif text-rr-gold/10 select-none">
            "
          </span>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-rr-gold/40"></div>
              <h3 className="text-sm font-sans text-rr-gold tracking-[0.2em] uppercase">Nuestra promesa</h3>
              <div className="h-[1px] w-12 bg-rr-gold/40"></div>
            </div>

            <p className="text-2xl md:text-4xl lg:text-5xl font-display text-transparent bg-clip-text bg-gradient-to-br from-rr-white via-rr-white to-rr-silver italic leading-relaxed md:leading-snug mb-10 max-w-4xl mx-auto">
              "Traemos experiencia de consultoría empresarial al mundo tech — y rigor técnico de datos a la mesa estratégica."
            </p>

            <div className="inline-block border border-rr-gold/20 rounded-full px-6 py-3 bg-[#0a2540]/30 backdrop-blur-sm">
              <p className="text-rr-silver font-sans text-sm md:text-base">
                <span className="text-rr-gold mr-2">✦</span>
                Liz R., <span className="opacity-70">socia fundadora · R&R Tech</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
