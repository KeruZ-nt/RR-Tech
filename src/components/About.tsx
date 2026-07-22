import { motion } from 'framer-motion'
import { Lightbulb, PenTool, MessageSquare, Code, Database, Cpu } from 'lucide-react'

export function About() {
  const founders = [
    {
      name: "Liz R.",
      role: "Socia fundadora · Dirección estratégica",
      desc: "Consultora empresarial con más de 20 años transformando organizaciones en gastronomía, retail y servicios. Lidera la visión de marca, comunicación estratégica y experiencia de cliente. Es quien convierte el propósito de cada empresa en un lenguaje digital que conecta.",
      tags: [
        { label: "Estrategia", icon: <Lightbulb className="w-4 h-4" /> },
        { label: "Branding", icon: <PenTool className="w-4 h-4" /> },
        { label: "Comunicación", icon: <MessageSquare className="w-4 h-4" /> }
      ]
    },
    {
      name: "Fabrizio R.",
      role: "Socio fundador · Dirección técnica",
      desc: "Especialista en arquitectura de sistemas, automatización de procesos y analítica de datos. Diseña la infraestructura digital que sostiene cada solución: robusta, escalable y orientada a resultados. Traduce la complejidad técnica en sistemas que las empresas realmente pueden operar y crecer.",
      tags: [
        { label: "Desarrollo", icon: <Code className="w-4 h-4" /> },
        { label: "Data", icon: <Database className="w-4 h-4" /> },
        { label: "Automatización", icon: <Cpu className="w-4 h-4" /> }
      ]
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative bg-[#061424] overflow-hidden border-t border-rr-silver/10">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 max-w-4xl"
          >
            <h2 className="text-sm font-sans text-rr-gold tracking-[0.3em] uppercase mb-6 flex items-center gap-4">
              <span className="w-16 h-px bg-rr-gold/50" /> Nuestra historia
            </h2>
            <h3 className="text-5xl md:text-7xl font-display font-bold text-rr-white mb-8 leading-[1.1]">
              Dos nombres. <span className="text-transparent bg-clip-text bg-gradient-to-r from-rr-gold to-rr-gold-light">Una visión compartida.</span>
            </h3>
            <p className="text-xl lg:text-2xl font-sans text-rr-silver leading-relaxed max-w-3xl">
              R&R Tech nació de la convicción de que las empresas peruanas merecen soluciones digitales de clase mundial — construidas con la misma dedicación con la que se cuida lo que más importa. Unimos dos mundos complementarios: la experiencia estratégica y creativa de una consultora con trayectoria de dos décadas, y el dominio técnico de una nueva generación formada en arquitectura de sistemas y datos.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hidden lg:block w-[400px] h-[400px] relative"
          >
            <div className="absolute inset-0" style={{ WebkitMaskImage: "radial-gradient(circle, black 50%, transparent 70%)", maskImage: "radial-gradient(circle, black 50%, transparent 70%)" }}>
              <img src="/dev_team.png" alt="Dev Team 3D" className="absolute inset-0 w-full h-full object-cover object-center mix-blend-lighten animate-[float_6s_ease-in-out_infinite]" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {founders.map((founder, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.2 * i, duration: 0.8, ease: "easeOut" }}
              key={i} 
              className="bg-[#071320]/80 backdrop-blur-xl rounded-[2.5rem] p-8 lg:p-12 flex flex-col items-center text-center shadow-[0_15px_40px_rgba(0,0,0,0.6)] border border-rr-silver/5 relative group hover:border-rr-gold/30 hover:bg-[#0a1829] hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)] transition-all duration-500 overflow-hidden"
            >
              {/* Centered Profile Avatar */}
              <div className="w-28 h-28 rounded-full border border-rr-silver/20 bg-[#0d1b2a] flex items-center justify-center relative overflow-hidden group-hover:scale-105 group-hover:border-rr-gold/50 group-hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] transition-all duration-500 mb-6">
                <span className="text-rr-silver/40 font-sans text-xs font-bold tracking-widest">FOTO</span>
              </div>

              {/* Header: Name and Role */}
              <div className="mb-6 relative z-10">
                <h4 className="text-3xl font-display font-bold text-rr-white mb-2 group-hover:text-rr-gold transition-colors duration-500">
                  {founder.name}
                </h4>
                <p className="text-sm font-sans text-rr-gold uppercase tracking-[0.2em] font-medium">
                  {founder.role}
                </p>
              </div>

              {/* Decorative short line */}
              <div className="w-10 h-px bg-rr-gold/30 mb-8 relative z-10" />

              {/* Description */}
              <p className="text-base text-rr-silver/90 leading-relaxed font-sans mb-10 flex-1 relative z-10">
                {founder.desc}
              </p>

              {/* Tags Section */}
              <div className="flex flex-wrap justify-center items-center gap-3 mt-auto w-full relative z-10">
                {founder.tags.map((tag, j) => (
                  <span key={j} className="flex items-center gap-2 bg-[#0d1b2a] border border-rr-silver/10 group-hover:border-rr-gold/20 transition-colors px-3.5 py-2 rounded-xl text-xs font-sans text-rr-silver-light hover:bg-[#122235]">
                    <span className="text-rr-gold w-4 h-4 flex items-center justify-center">{tag.icon}</span>
                    {tag.label}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
