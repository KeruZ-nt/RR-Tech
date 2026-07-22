import { motion } from 'framer-motion'
import { Smartphone, Globe, Paintbrush, LineChart } from 'lucide-react'

export function Services() {
  const services = [
    {
      num: "01",
      icon: <Smartphone className="w-8 h-8" />,
      title: "Aplicaciones a medida",
      desc: "Apps web y móviles diseñadas para los procesos reales de tu negocio — no plantillas genéricas, sino herramientas que tu equipo realmente usa."
    },
    {
      num: "02",
      icon: <Globe className="w-8 h-8" />,
      title: "Páginas y plataformas web",
      desc: "Presencia digital estratégica: desde landing pages de alto impacto hasta portales corporativos completos con gestión de contenido."
    },
    {
      num: "03",
      icon: <Paintbrush className="w-8 h-8" />,
      title: "Branding e identidad digital",
      desc: "Tu marca en el mundo digital: visual, tono, comunicación y coherencia en todos los puntos de contacto con tu cliente."
    },
    {
      num: "04",
      icon: <LineChart className="w-8 h-8" />,
      title: "Consultoría de transformación",
      desc: "Diagnóstico, hoja de ruta y acompañamiento para digitalizar tu empresa de manera inteligente y sostenible."
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-32 relative bg-[#061424] overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h2 className="text-sm font-sans text-rr-gold tracking-[0.3em] uppercase mb-6 flex items-center gap-4">
              <span className="w-16 h-px bg-rr-gold/50" /> Lo que construimos
            </h2>
            <h3 className="text-5xl md:text-6xl font-display font-bold text-rr-white leading-[1.1]">
              Soluciones digitales con <span className="text-transparent bg-clip-text bg-gradient-to-r from-rr-gold to-rr-gold-light">propósito de negocio</span>
            </h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hidden lg:block w-[400px] h-[400px] relative"
          >
            <div className="absolute inset-0" style={{ WebkitMaskImage: "radial-gradient(circle, black 50%, transparent 70%)", maskImage: "radial-gradient(circle, black 50%, transparent 70%)" }}>
              <img src="/tech_strategy.png" alt="Tech Strategy 3D" className="absolute inset-0 w-full h-full object-cover object-center mix-blend-lighten animate-[float_7s_ease-in-out_infinite_reverse]" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
              whileHover={{ y: -12 }}
              key={i} 
              className="group p-8 lg:p-12 rounded-[2.5rem] bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/5 hover:border-rr-gold/30 hover:bg-[#0a1829] transition-all duration-500 relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)]"
            >
              <div className="absolute top-0 right-0 p-8 text-7xl lg:text-8xl font-display font-bold text-rr-silver/5 group-hover:text-rr-gold/10 transition-all duration-700 transform group-hover:-translate-x-2 group-hover:translate-y-2 translate-x-4 -translate-y-6 select-none tabular-nums whitespace-nowrap z-0">
                {service.num}
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 rounded-[1.25rem] bg-[#0d1b2a] border border-rr-silver/10 flex items-center justify-center text-rr-gold mb-8 group-hover:scale-110 group-hover:border-rr-gold/30 group-hover:bg-[#122235] group-hover:shadow-[0_0_20px_rgba(201,168,76,0.2)] transition-all duration-500 relative">
                  {service.icon}
                </div>
                <h4 className="text-3xl font-display font-semibold text-rr-white mb-5 group-hover:text-rr-gold transition-colors duration-500">
                  {service.title}
                </h4>
                <p className="text-rr-silver font-sans leading-relaxed text-lg lg:text-xl">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
