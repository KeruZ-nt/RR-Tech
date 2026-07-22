import { motion } from 'framer-motion'

export function Stats() {
  const stats = [
    { value: "20+", label: "Años de experiencia empresarial combinada" },
    { value: "360°", label: "Visión estratégica, técnica y creativa" },
    { value: "∞", label: "Sectores atendidos — cualquier industria" }
  ];

  return (
    <section id="stats" className="py-16 lg:py-24 relative z-10 border-y border-rr-gold/10 bg-gradient-to-r from-rr-navy-dark via-[#0a2540] to-rr-navy-dark shadow-[0_0_50px_rgba(0,0,0,0.5)] scroll-mt-24">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-sans text-rr-gold tracking-[0.3em] uppercase opacity-80">Impacto en números</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.02 }}
              key={i} 
              className="text-center p-10 rounded-[2.5rem] bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/5 hover:border-rr-gold/30 hover:bg-[#0a1829] transition-all duration-500 relative group overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rr-gold/5 via-transparent to-rr-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="text-6xl lg:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-[#E8C97A] via-[#C9A84C] to-[#8c732b] mb-6 drop-shadow-[0_0_30px_rgba(201,168,76,0.4)] group-hover:scale-110 transition-transform duration-700">
                  {stat.value}
                </div>
                <p className="text-rr-silver font-sans text-lg lg:text-xl leading-relaxed">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
