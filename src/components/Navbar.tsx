import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed top-4 left-4 right-4 md:left-8 md:right-8 z-50 rounded-2xl bg-[#071320]/80 backdrop-blur-xl border border-rr-silver/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 group cursor-pointer relative z-50"
          onClick={() => { setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          {/* Logo placeholder - ready for the real image */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rr-gold to-rr-gold-light flex items-center justify-center font-display font-bold text-rr-navy-dark shadow-[0_0_15px_rgba(201,168,76,0.3)] group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
            RR
          </div>
          <span className="font-display font-semibold text-xl tracking-wider text-rr-white group-hover:text-rr-gold transition-colors duration-300">
            TECH
          </span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-sans font-medium text-rr-silver text-sm uppercase tracking-wider">
          <button onClick={() => scrollTo('services')} className="hover:text-rr-gold transition-colors duration-200 uppercase tracking-wider">Servicios</button>
          <button onClick={() => scrollTo('about')} className="hover:text-rr-gold transition-colors duration-200 uppercase tracking-wider">Nosotros</button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo('contact')}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rr-gold to-rr-gold-light text-rr-navy-dark font-bold hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] transition-all duration-300 uppercase tracking-wider text-sm"
          >
            Agenda una reunión
          </motion.button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          className="md:hidden relative z-50 p-2 text-rr-silver hover:text-rr-gold transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-[120%] left-0 right-0 bg-[#071320]/95 backdrop-blur-2xl border border-rr-silver/10 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.5)] p-6 overflow-hidden"
          >
            <div className="flex flex-col gap-6 items-center text-center">
              <button onClick={() => scrollTo('services')} className="text-xl font-display font-bold text-rr-white hover:text-rr-gold transition-colors w-full py-2">Servicios</button>
              <button onClick={() => scrollTo('about')} className="text-xl font-display font-bold text-rr-white hover:text-rr-gold transition-colors w-full py-2">Nosotros</button>
              <button onClick={() => scrollTo('contact')} className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-rr-gold to-rr-gold-light text-rr-navy-dark font-bold text-lg mt-4 shadow-[0_0_20px_rgba(201,168,76,0.3)]">
                Agenda una reunión
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
