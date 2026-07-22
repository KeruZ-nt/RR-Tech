import { motion } from 'framer-motion'
import { Users, Settings, Target, Lightbulb, ShieldCheck, TrendingUp } from 'lucide-react'

export function Values() {
  const values = [
    { title: "Raíz familiar", desc: "Cada cliente es parte de nuestra historia. Trabajamos como si fuera nuestro propio negocio.", icon: <Users className="w-7 h-7" /> },
    { title: "Excelencia técnica", desc: "Código sólido, procesos claros y estándares que no negociamos bajo ninguna circunstancia.", icon: <Settings className="w-7 h-7" /> },
    { title: "Visión estratégica", desc: "No construimos por construir. Cada decisión tiene un propósito de negocio detrás.", icon: <Target className="w-7 h-7" /> },
    { title: "Creatividad aplicada", desc: "El diseño no es decoración — es la primera conversación que tienes con tu cliente.", icon: <Lightbulb className="w-7 h-7" /> },
    { title: "Honestidad radical", desc: "Te decimos lo que necesitas escuchar, no solo lo que quieres oír.", icon: <ShieldCheck className="w-7 h-7" /> },
    { title: "Resultados reales", desc: "Medimos el éxito por el impacto en tu negocio, no por entregas en papel.", icon: <TrendingUp className="w-7 h-7" /> }
  ];

  return (
    <section id="values" className="py-20 lg:py-32 relative bg-gradient-to-b from-[#061424] via-[#09223b] to-[#061424] shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col items-center justify-center text-center mb-16 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-[200px] h-[200px] relative mb-4"
          >
            <div className="absolute inset-0" style={{ WebkitMaskImage: "radial-gradient(circle, black 50%, transparent 70%)", maskImage: "radial-gradient(circle, black 50%, transparent 70%)" }}>
              <img src="/core_values.png" alt="Core Values 3D" className="absolute inset-0 w-full h-full object-cover object-center mix-blend-lighten animate-[float_5s_ease-in-out_infinite]" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-3xl"
          >
            <h2 className="text-sm font-sans text-rr-gold tracking-[0.3em] uppercase mb-4 opacity-80 flex items-center justify-center gap-4">
              <span className="w-12 h-px bg-rr-gold/50" /> Lo que nos define <span className="w-12 h-px bg-rr-gold/50" />
            </h2>
            <h3 className="text-5xl md:text-6xl font-display font-bold text-rr-white drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">Nuestros valores</h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {values.map((val, i) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.02 }}
              key={i} 
              className="p-8 lg:p-10 rounded-[2rem] bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/5 hover:border-rr-gold/30 hover:bg-[#0a1829] transition-all duration-500 group shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)] relative overflow-hidden flex flex-col items-center text-center justify-between"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rr-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-[#0d1b2a] border border-rr-silver/10 flex items-center justify-center mb-6 group-hover:bg-[#122235] group-hover:border-rr-gold/30 transition-all duration-500 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)]">
                  <span className="text-rr-gold group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(201,168,76,0.8)] transition-all duration-500">
                    {val.icon}
                  </span>
                </div>
                <h4 className="text-2xl font-display font-bold text-rr-white mb-3 group-hover:text-rr-gold transition-colors duration-500">{val.title}</h4>
                <p className="text-rr-silver font-sans leading-relaxed text-lg">{val.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
