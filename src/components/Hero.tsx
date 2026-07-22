import { motion } from 'framer-motion'
import { ArrowRight, Code, PenTool, Database, Lightbulb } from 'lucide-react'

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] as const }
    }
  }

  const floatingAnimation = (delay: number) => ({
    y: ["-15px", "15px"],
    transition: {
      y: {
        duration: 3 + delay,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut" as const,
      }
    }
  });

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-rr-navy-dark">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden bg-[#040f1a]">
        {/* Slow Zoom Office Image */}
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }} 
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80" 
            alt="Premium Tech Office" 
            className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity" 
          />
        </motion.div>
        
        {/* Animated Glow Orbs */}
        <motion.div 
          animate={{ 
            x: ["0%", "5%", "0%"],
            y: ["0%", "5%", "0%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-rr-gold/10 rounded-full blur-[150px] pointer-events-none"
        />
        <motion.div 
          animate={{ 
            x: ["0%", "-5%", "0%"],
            y: ["0%", "-5%", "0%"],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#0a2540] rounded-full blur-[120px] pointer-events-none translate-y-1/3 translate-x-1/3"
        />

        {/* Overlays for dark theme blending - Expanded visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-rr-navy-dark via-rr-navy-dark/40 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_25%,_#040f1a_100%)] opacity-70 pointer-events-none"></div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-16"
      >
        <div className="flex-1 text-left space-y-8 z-20">
          <motion.h1 variants={itemVariants} className="text-5xl md:text-8xl font-display font-bold leading-[1.1] tracking-tight">
            Presencia digital <br />
            <span className="relative inline-block mt-2">
              <span className="absolute -inset-2 bg-gradient-to-r from-rr-gold/20 to-transparent blur-xl"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-rr-gold via-rr-gold-light to-[#fff5d6] drop-shadow-[0_0_30px_rgba(201,168,76,0.5)]">
                de clase mundial
              </span>
            </span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl md:text-2xl font-sans text-rr-silver max-w-2xl leading-relaxed font-light">
            Apps, plataformas, branding y consultoría — todo bajo un mismo techo familiar diseñado para escalar tu negocio.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6 pt-6">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('contact')}
              className="relative w-full sm:w-auto px-10 py-5 rounded-full bg-gradient-to-r from-rr-gold via-rr-gold-light to-rr-gold bg-[length:200%_auto] text-rr-navy-dark font-sans font-bold text-lg hover:bg-right transition-all duration-500 shadow-[0_0_40px_rgba(201,168,76,0.4)] hover:shadow-[0_0_60px_rgba(201,168,76,0.6)] text-center cursor-pointer group overflow-hidden"
            >
              <span className="relative flex items-center justify-center gap-3 z-10">
                Inicia tu proyecto
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('services')}
              className="w-full sm:w-auto px-10 py-5 rounded-full bg-rr-navy-dark/50 backdrop-blur-md border border-rr-silver/20 text-rr-white hover:border-rr-gold hover:text-rr-gold transition-colors duration-300 text-center cursor-pointer font-bold text-lg"
            >
              Explorar Servicios
            </motion.button>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex-1 relative h-[600px] w-full hidden lg:block perspective-1000"
        >
          {/* Floating dynamic cards layout */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Center glowing orb */}
            <div className="absolute w-48 h-48 bg-rr-gold/20 blur-[60px] rounded-full animate-pulse" />
            
            {/* Development Card */}
            <motion.div 
              animate={floatingAnimation(0)}
              className="absolute top-24 left-16 p-4 pr-6 rounded-2xl bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex items-center gap-3 hover:border-rr-gold/30 hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)] transition-all duration-500 cursor-default group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0d1b2a] flex items-center justify-center border border-rr-silver/10 group-hover:bg-[#122235] group-hover:border-rr-gold/30 transition-all duration-500">
                <Code className="text-rr-gold w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-bold text-rr-white text-lg group-hover:text-rr-gold transition-colors duration-500 leading-tight">Desarrollo</p>
                <p className="font-sans text-rr-silver text-xs mt-0.5">Apps & Web</p>
              </div>
            </motion.div>

            {/* Strategy Card */}
            <motion.div 
              animate={floatingAnimation(1.5)}
              className="absolute top-40 right-8 p-4 pr-6 rounded-2xl bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex items-center gap-3 hover:border-rr-gold/30 hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)] transition-all duration-500 cursor-default z-10 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0d1b2a] flex items-center justify-center border border-rr-silver/10 group-hover:bg-[#122235] group-hover:border-rr-gold/30 transition-all duration-500">
                <Lightbulb className="text-rr-silver-light w-5 h-5 group-hover:text-rr-gold transition-colors duration-500" />
              </div>
              <div>
                <p className="font-display font-bold text-rr-white text-lg group-hover:text-rr-gold transition-colors duration-500 leading-tight">Estrategia</p>
                <p className="font-sans text-rr-silver text-xs mt-0.5">Visión 360°</p>
              </div>
            </motion.div>

            {/* Branding Card */}
            <motion.div 
              animate={floatingAnimation(0.5)}
              className="absolute bottom-40 left-8 p-4 pr-6 rounded-2xl bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex items-center gap-3 hover:border-rr-gold/30 hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)] transition-all duration-500 cursor-default z-10 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0d1b2a] flex items-center justify-center border border-rr-silver/10 group-hover:bg-[#122235] group-hover:border-rr-gold/30 transition-all duration-500">
                <PenTool className="text-rr-gold w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-bold text-rr-white text-lg group-hover:text-rr-gold transition-colors duration-500 leading-tight">Branding</p>
                <p className="font-sans text-rr-silver text-xs mt-0.5">Identidad Digital</p>
              </div>
            </motion.div>

            {/* Data Card */}
            <motion.div 
              animate={floatingAnimation(2)}
              className="absolute bottom-24 right-16 p-4 pr-6 rounded-2xl bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex items-center gap-3 hover:border-rr-gold/30 hover:shadow-[0_20px_50px_rgba(201,168,76,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)] transition-all duration-500 cursor-default group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0d1b2a] flex items-center justify-center border border-rr-silver/10 group-hover:bg-[#122235] group-hover:border-rr-gold/30 transition-all duration-500">
                <Database className="text-[#A8B4C0] w-5 h-5 group-hover:text-rr-gold transition-colors duration-500" />
              </div>
              <div>
                <p className="font-display font-bold text-rr-white text-lg group-hover:text-rr-gold transition-colors duration-500 leading-tight">Datos</p>
                <p className="font-sans text-rr-silver text-xs mt-0.5">Analítica y Nube</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
