import { motion } from 'framer-motion'
import { Code, Lightbulb, Database, PenTool, Smartphone, Globe, LineChart, Cpu } from 'lucide-react'

export function Banner() {
  const items = [
    { text: "Transformación Digital", icon: <Cpu className="w-6 h-6" /> },
    { text: "Estrategia 360°", icon: <Lightbulb className="w-6 h-6" /> },
    { text: "Desarrollo a Medida", icon: <Code className="w-6 h-6" /> },
    { text: "Data Analytics", icon: <Database className="w-6 h-6" /> },
    { text: "Consultoría", icon: <LineChart className="w-6 h-6" /> },
    { text: "Identidad de Marca", icon: <PenTool className="w-6 h-6" /> },
    { text: "Soluciones Web", icon: <Globe className="w-6 h-6" /> },
    { text: "Apps Móviles", icon: <Smartphone className="w-6 h-6" /> }
  ];
  
  // Duplicamos exactamente una vez para el loop
  const duplicatedItems = [...items, ...items];

  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-[#B5953F] via-[#D4B55A] to-[#B5953F] text-[#040f1a] py-6 border-y border-[#E8C97A]/40 relative z-20 shadow-[0_0_40px_rgba(201,168,76,0.2)]">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        className="flex whitespace-nowrap items-center w-max"
      >
        {duplicatedItems.map((item, index) => (
          <div key={index} className="flex items-center mx-12 gap-12 group">
            <span className="text-2xl font-display font-black uppercase tracking-[0.2em] drop-shadow-[0_1px_1px_rgba(255,255,255,0.3)]">{item.text}</span>
            <div className="opacity-70 group-hover:opacity-100 transition-opacity">
              <div className="p-2 bg-rr-navy-dark/10 rounded-xl text-rr-navy-dark">
                {item.icon}
              </div>
            </div>
            <span className="text-rr-navy-dark/20 ml-6">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
