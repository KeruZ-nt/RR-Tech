import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, CheckCircle2, User, Mail, Send } from 'lucide-react';

export function Footer() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1); // 1: Date/Time, 2: Form, 3: Success

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  
  const timeSlots = ["10:00 AM", "02:00 PM", "04:00 PM"];

  // Mock logic: Weekends and some random days are blocked
  const isDayBlocked = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dayOfWeek = date.getDay();
    const today = new Date();
    today.setHours(0,0,0,0);
    
    // Past days
    if (date < today) return true;
    
    // Weekends
    if (dayOfWeek === 0 || dayOfWeek === 6) return true;

    // Random blocked days (just for simulation: 13th and 24th)
    if (day === 13 || day === 24) return true;

    return false;
  };

  // Mock logic: Specific time slots blocked on specific days
  const isTimeBlocked = (day: number, time: string) => {
    // Just a mock: If day is even, block 2:00 PM. If day is multiple of 5, block 10:00 AM.
    if (day % 2 === 0 && time === "02:00 PM") return true;
    if (day % 5 === 0 && time === "10:00 AM") return true;
    return false;
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const renderCalendar = () => {
    const days = [];
    // Empty cells for alignment
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="w-10 h-10"></div>);
    }
    
    for (let d = 1; d <= daysInMonth; d++) {
      const blocked = isDayBlocked(d);
      const selected = selectedDate === d;
      
      days.push(
        <button
          key={d}
          onClick={() => {
            setSelectedDate(d);
            setSelectedTime(null);
          }}
          disabled={blocked}
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-sans transition-all duration-200
            ${blocked ? 'text-rr-silver/30 cursor-not-allowed line-through' : 
              selected ? 'bg-rr-gold text-rr-navy-dark font-bold shadow-[0_0_15px_rgba(201,168,76,0.4)]' : 
              'text-rr-silver hover:bg-rr-silver/10 hover:text-rr-white'}`}
        >
          {d}
        </button>
      );
    }
    return days;
  };

  return (
    <footer id="contact" className="border-t border-rr-gold/20 bg-[#040f1a] relative overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-rr-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          
          {/* Left Column: CTA Text */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-rr-white mb-6 leading-tight">
              ¿Listo para construir tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-rr-gold to-rr-gold-light">próximo espacio digital?</span>
            </h2>
            <p className="text-xl text-rr-silver font-sans mb-10 leading-relaxed">
              Reserva una llamada estratégica. Sin compromiso, 100% enfocada en tu visión y en cómo la tecnología puede acelerarla.
            </p>
            
            <div className="hidden lg:block space-y-6">
              <div className="flex items-center gap-4 text-rr-silver">
                <div className="w-12 h-12 rounded-full bg-rr-navy-light flex items-center justify-center border border-rr-silver/10">
                  <CalendarIcon size={20} className="text-rr-gold" />
                </div>
                <div>
                  <h4 className="text-rr-white font-bold font-sans">1. Elige tu fecha</h4>
                  <p className="text-sm">Encuentra el espacio que mejor se adapte a ti.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-rr-silver">
                <div className="w-12 h-12 rounded-full bg-rr-navy-light flex items-center justify-center border border-rr-silver/10">
                  <User size={20} className="text-rr-gold" />
                </div>
                <div>
                  <h4 className="text-rr-white font-bold font-sans">2. Comparte tu contexto</h4>
                  <p className="text-sm">Déjanos tus datos para prepararnos para la sesión.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scheduling Form */}
          <div className="bg-gradient-to-b from-rr-navy-light to-[#071324] border border-rr-gold/20 p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
            {/* Subtle glow inside the card */}
            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-rr-gold/50 to-transparent"></div>
            
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-2xl font-display font-bold text-rr-white mb-6 flex items-center gap-3">
                    <CalendarIcon className="text-rr-gold" />
                    Selecciona Fecha y Hora
                  </h3>
                  
                  {/* Calendar Header */}
                  <div className="flex items-center justify-between mb-6 bg-[#040f1a] p-3 rounded-lg border border-rr-silver/5 shadow-inner">
                    <button onClick={prevMonth} className="p-1 hover:text-rr-gold text-rr-silver transition-colors"><ChevronLeft size={20} /></button>
                    <span className="font-sans font-bold text-rr-white tracking-wide">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                    <button onClick={nextMonth} className="p-1 hover:text-rr-gold text-rr-silver transition-colors"><ChevronRight size={20} /></button>
                  </div>

                  {/* Calendar Grid */}
                  <div className="mb-8">
                    <div className="grid grid-cols-7 gap-1 text-center mb-2">
                      {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'].map(day => (
                        <div key={day} className="text-xs font-bold text-rr-gold/70 uppercase tracking-wider">{day}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1 justify-items-center">
                      {renderCalendar()}
                    </div>
                  </div>

                  {/* Time Slots */}
                  {selectedDate && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="border-t border-rr-gold/10 pt-6"
                    >
                      <h4 className="text-sm font-sans font-bold text-rr-silver mb-4 flex items-center gap-2">
                        <Clock size={16} className="text-rr-gold/70" /> Horarios disponibles
                      </h4>
                      <div className="grid grid-cols-3 gap-3">
                        {timeSlots.map(time => {
                          const blocked = isTimeBlocked(selectedDate, time);
                          const selected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              disabled={blocked}
                              onClick={() => setSelectedTime(time)}
                              className={`py-2 px-1 rounded-lg text-sm font-sans font-bold transition-all duration-200 border
                                ${blocked ? 'opacity-30 border-rr-silver/10 bg-[#040f1a] text-rr-silver cursor-not-allowed' : 
                                  selected ? 'bg-rr-gold border-rr-gold text-rr-navy-dark shadow-[0_0_15px_rgba(201,168,76,0.3)]' : 
                                  'bg-[#040f1a] border-rr-silver/10 text-rr-silver hover:border-rr-gold/50 hover:text-rr-white shadow-sm'}`}
                            >
                              {time}
                            </button>
                          )
                        })}
                      </div>
                      
                      {selectedTime && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex justify-end">
                          <button 
                            onClick={() => setStep(2)}
                            className="bg-gradient-to-r from-rr-gold to-rr-gold-light text-rr-navy-dark font-bold font-sans py-3 px-8 rounded-full hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] transition-all duration-200 flex items-center gap-2"
                          >
                            Continuar <ChevronRight size={18} />
                          </button>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <button 
                    onClick={() => setStep(1)}
                    className="text-sm text-rr-silver hover:text-rr-gold transition-colors flex items-center gap-1 mb-6"
                  >
                    <ChevronLeft size={16} /> Volver al calendario
                  </button>

                  <h3 className="text-2xl font-display font-bold text-rr-white mb-2">Tus Datos</h3>
                  <p className="text-sm text-rr-silver mb-6">
                    Sesión agendada para el <strong className="text-rr-gold">{selectedDate} de {monthNames[currentDate.getMonth()]} a las {selectedTime}</strong>
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-rr-gold/80 uppercase tracking-wider mb-2">Nombre Completo</label>
                      <div className="relative">
                        <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-rr-silver/50" />
                        <input type="text" className="w-full bg-[#040f1a] border border-rr-silver/10 shadow-inner rounded-lg py-3 pl-10 pr-4 text-rr-white focus:outline-none focus:border-rr-gold transition-colors" placeholder="Ej. Juan Pérez" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-rr-gold/80 uppercase tracking-wider mb-2">Correo Electrónico</label>
                      <div className="relative">
                        <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-rr-silver/50" />
                        <input type="email" className="w-full bg-[#040f1a] border border-rr-silver/10 shadow-inner rounded-lg py-3 pl-10 pr-4 text-rr-white focus:outline-none focus:border-rr-gold transition-colors" placeholder="correo@empresa.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-rr-gold/80 uppercase tracking-wider mb-2">¿Sobre qué conversaremos?</label>
                      <textarea className="w-full bg-[#040f1a] border border-rr-silver/10 shadow-inner rounded-lg py-3 px-4 text-rr-white focus:outline-none focus:border-rr-gold transition-colors h-24 resize-none" placeholder="Cuéntanos brevemente sobre tu proyecto..."></textarea>
                    </div>

                    <button 
                      onClick={() => setStep(3)}
                      className="w-full bg-gradient-to-r from-rr-gold to-rr-gold-light text-rr-navy-dark font-bold font-sans py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 mt-4 shadow-[0_0_15px_rgba(201,168,76,0.3)] hover:shadow-[0_0_25px_rgba(201,168,76,0.5)]"
                    >
                      <Send size={18} /> Confirmar Reunión
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-rr-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-rr-gold" />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-rr-white mb-4">¡Reserva Confirmada!</h3>
                  <p className="text-rr-silver mb-8 leading-relaxed">
                    Hemos agendado tu sesión para el <strong className="text-rr-white">{selectedDate} de {monthNames[currentDate.getMonth()]} a las {selectedTime}</strong>.<br/> Te enviaremos un correo con el enlace de la reunión.
                  </p>
                  <button 
                    onClick={() => {
                      setStep(1);
                      setSelectedDate(null);
                      setSelectedTime(null);
                    }}
                    className="text-sm font-bold text-rr-gold hover:text-rr-gold-light uppercase tracking-widest transition-colors"
                  >
                    Agendar otra reunión
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="pt-8 border-t border-rr-silver/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-sans text-rr-silver/60 text-sm">
            © {new Date().getFullYear()} R&R TECH · Lima, Perú
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-rr-silver/60 hover:text-rr-gold text-sm transition-colors">Términos de Servicio</a>
            <a href="#" className="text-rr-silver/60 hover:text-rr-gold text-sm transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
