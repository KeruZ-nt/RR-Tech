import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Calendar as CalendarIcon, Clock, CheckCircle2, AlertCircle, CalendarX } from 'lucide-react'

export const Route = createFileRoute('/dashboard/agenda')({
  component: DashboardAgenda,
})

// Initial Mock Data
const INITIAL_APPOINTMENTS = [
  { id: 1, name: "Carlos Mendoza", email: "cmendoza@empresa.com", date: "24 de Julio", time: "10:00 AM", status: "confirmed", reason: "Consultoría de transformación digital para mi empresa de logística." },
  { id: 2, name: "Ana Torres", email: "ana.torres@startup.io", date: "26 de Julio", time: "02:00 PM", status: "pending", reason: "Quiero armar una nueva aplicación móvil y necesito asesoría técnica." },
  { id: 3, name: "Miguel Ruiz", email: "mruiz1980@gmail.com", date: "28 de Julio", time: "04:00 PM", status: "confirmed", reason: "Auditoría de infraestructura cloud." },
]

function DashboardAgenda() {
  const [currentDate, setCurrentDate] = useState(new Date())
  
  // Interactive Appointments State
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS)
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null)

  // Admin Availability State
  const [selectedAdminDate, setSelectedAdminDate] = useState<number | null>(null)
  
  // Mock Admin Blocked Days (Full days blocked)
  const [blockedDays, setBlockedDays] = useState<number[]>([13, 24])
  
  // Specific blocked slots per day (Format: "YYYY-MM-DD": ["10:00 AM"])
  const [blockedSlots, setBlockedSlots] = useState<Record<string, string[]>>({})

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
  const allSlots = ["10:00 AM", "02:00 PM", "04:00 PM"]

  const changeStatus = (id: number, newStatus: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: newStatus } : apt
    ))
    setOpenDropdownId(null)
  }

  const getDateKey = (day: number) => {
    return `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`
  }

  const isDayBlocked = (day: number) => blockedDays.includes(day)
  
  const toggleFullDayBlock = (day: number) => {
    if (isDayBlocked(day)) {
      setBlockedDays(blockedDays.filter(d => d !== day))
    } else {
      setBlockedDays([...blockedDays, day])
      // If we block the full day, clear specific slot restrictions
      const key = getDateKey(day)
      if (blockedSlots[key]) {
        const newSlots = { ...blockedSlots }
        delete newSlots[key]
        setBlockedSlots(newSlots)
      }
    }
  }

  const toggleSlotBlock = (day: number, slot: string) => {
    const key = getDateKey(day)
    const currentDaySlots = blockedSlots[key] || []
    
    let newDaySlots;
    if (currentDaySlots.includes(slot)) {
      newDaySlots = currentDaySlots.filter(s => s !== slot)
    } else {
      newDaySlots = [...currentDaySlots, slot]
    }

    setBlockedSlots({
      ...blockedSlots,
      [key]: newDaySlots
    })
  }

  const renderAdminCalendar = () => {
    const days = []
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="w-8 h-8"></div>)
    }
    
    for (let d = 1; d <= daysInMonth; d++) {
      const blocked = isDayBlocked(d)
      const isSelected = selectedAdminDate === d
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), d)
      const isWeekend = date.getDay() === 0 || date.getDay() === 6
      const isPast = date < new Date(new Date().setHours(0,0,0,0))
      
      const key = getDateKey(d)
      const hasSpecificBlockedSlots = blockedSlots[key] && blockedSlots[key].length > 0
      const isToggleable = !isWeekend && !isPast

      days.push(
        <button
          key={d}
          onClick={() => isToggleable && setSelectedAdminDate(d)}
          disabled={!isToggleable}
          title={blocked ? "Día bloqueado" : "Día disponible"}
          className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-sans transition-all duration-200 border relative
            ${isPast ? 'text-rr-silver/20 border-transparent cursor-not-allowed' : 
              isWeekend ? 'text-rr-silver/40 bg-rr-silver/5 border-transparent cursor-not-allowed' : 
              blocked ? 'bg-red-500/20 text-red-400 border-red-500/30' : 
              isSelected ? 'bg-rr-gold text-rr-navy-dark border-rr-gold shadow-[0_0_10px_rgba(201,168,76,0.3)] font-bold' :
              'bg-rr-navy-light text-rr-white border-rr-silver/20 hover:border-rr-gold hover:text-rr-gold'}`}
        >
          {d}
          {/* Indicator for partially blocked days */}
          {!blocked && hasSpecificBlockedSlots && !isSelected && (
            <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-yellow-500 rounded-full" />
          )}
        </button>
      )
    }
    return days
  }

  return (
    <div className="animate-in fade-in duration-500 flex flex-col h-[calc(100vh-6rem)]" onClick={() => setOpenDropdownId(null)}>
      <header className="mb-4 shrink-0">
        <h1 className="text-2xl font-display font-bold text-rr-white mb-1">Agendamiento</h1>
        <p className="text-sm text-rr-silver font-sans">Gestiona tus citas, bloquea horarios y revisa las solicitudes.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 flex-1 min-h-0">
        
        {/* Left Column: Appointments List */}
        <div className="xl:col-span-2 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-3 shrink-0">
            <h2 className="text-lg font-display font-bold text-rr-white flex items-center gap-2">
              <CalendarIcon size={18} className="text-rr-gold" />
              Próximas Citas
            </h2>
          </div>

          <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
            {appointments.map((apt) => (
              <div key={apt.id} className="bg-rr-navy-light border border-rr-silver/10 rounded-lg p-4 hover:border-rr-gold/30 transition-colors">
                <div className="flex justify-between items-start gap-4 mb-3">
                  <div>
                    <h3 className="text-base font-bold text-rr-white font-sans leading-tight">{apt.name}</h3>
                    <p className="text-xs text-rr-silver">{apt.email}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 relative">
                    
                    {/* Status Badge / Dropdown Toggle */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenDropdownId(openDropdownId === apt.id ? null : apt.id);
                      }}
                      className="transition-transform hover:scale-105 active:scale-95"
                    >
                      {apt.status === 'confirmed' && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-full border border-green-400/20">
                          <CheckCircle2 size={12} /> Confirmado
                        </span>
                      )}
                      {apt.status === 'pending' && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full border border-yellow-400/20">
                          <AlertCircle size={12} /> Pendiente
                        </span>
                      )}
                      {apt.status === 'cancelled' && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 bg-red-400/10 px-2 py-1 rounded-full border border-red-400/20">
                          <CalendarX size={12} /> Cancelado
                        </span>
                      )}
                    </button>

                    {/* Dropdown Menu */}
                    {openDropdownId === apt.id && (
                      <div className="absolute top-6 right-0 w-32 bg-[#05111c] border border-rr-silver/20 rounded-lg shadow-xl z-20 py-1 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <button onClick={() => changeStatus(apt.id, 'confirmed')} className="w-full text-left px-3 py-1.5 text-xs text-green-400 hover:bg-rr-silver/10 font-bold">Confirmar</button>
                        <button onClick={() => changeStatus(apt.id, 'pending')} className="w-full text-left px-3 py-1.5 text-xs text-yellow-400 hover:bg-rr-silver/10 font-bold">Pendiente</button>
                        <button onClick={() => changeStatus(apt.id, 'cancelled')} className="w-full text-left px-3 py-1.5 text-xs text-red-400 hover:bg-rr-silver/10 font-bold">Cancelar</button>
                      </div>
                    )}
                    <div className="bg-[#05111c] px-2 py-1 rounded border border-rr-silver/10 flex items-center gap-1.5">
                      <Clock size={12} className="text-rr-gold" />
                      <span className="text-xs font-bold text-rr-white">{apt.date} - {apt.time}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#05111c] p-2.5 rounded border border-rr-silver/5">
                  <p className="text-xs text-rr-silver italic">"{apt.reason}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Admin Calendar & Settings */}
        <div className="space-y-4 flex flex-col min-h-0">
          {/* Admin Calendar */}
          <div className="bg-rr-navy-light border border-rr-silver/10 rounded-lg p-4 shrink-0">
            <h2 className="text-base font-display font-bold text-rr-white flex items-center gap-2 mb-1">
              <CalendarX size={16} className="text-rr-gold" />
              Seleccionar Día
            </h2>
            <p className="text-[10px] text-rr-silver mb-3">Clic en un día para configurar su disponibilidad.</p>

            <div className="flex items-center justify-between mb-3 bg-[#05111c] p-2 rounded border border-rr-silver/10">
              <button onClick={() => { setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)); setSelectedAdminDate(null); }} className="p-1 hover:text-rr-gold text-rr-silver transition-colors text-[10px] font-bold uppercase tracking-wider">Ant</button>
              <span className="font-sans font-bold text-rr-white text-xs">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
              <button onClick={() => { setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)); setSelectedAdminDate(null); }} className="p-1 hover:text-rr-gold text-rr-silver transition-colors text-[10px] font-bold uppercase tracking-wider">Sig</button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-1">
              {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'].map(day => (
                <div key={day} className="text-[9px] font-bold text-rr-silver/60 uppercase tracking-wider">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 justify-items-center">
              {renderAdminCalendar()}
            </div>
          </div>

          {/* Time Slots Availability for Selected Day */}
          <div className="bg-rr-navy-light border border-rr-silver/10 rounded-lg p-4 shrink-0 flex-1 flex flex-col">
            <h2 className="text-base font-display font-bold text-rr-white mb-1">
              Disponibilidad
            </h2>
            
            {selectedAdminDate ? (
              <div className="animate-in fade-in duration-300">
                <p className="text-[11px] text-rr-gold font-bold mb-3 uppercase tracking-wider">
                  Para el {selectedAdminDate} de {monthNames[currentDate.getMonth()]}
                </p>
                
                {/* Full day block toggle */}
                <div className="flex items-center justify-between p-3 rounded mb-4 bg-rr-navy-dark border border-rr-silver/20">
                  <span className="text-xs font-bold text-rr-white">Bloquear Día Completo</span>
                  <button 
                    onClick={() => toggleFullDayBlock(selectedAdminDate)}
                    className={`w-10 h-5 rounded-full relative transition-colors ${isDayBlocked(selectedAdminDate) ? 'bg-red-500' : 'bg-rr-silver/30'}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-rr-white rounded-full transition-transform ${isDayBlocked(selectedAdminDate) ? 'translate-x-5' : 'translate-x-1'}`}></div>
                  </button>
                </div>

                {!isDayBlocked(selectedAdminDate) && (
                  <div className="space-y-2">
                    <p className="text-[10px] text-rr-silver mb-2">Activa o desactiva horarios individuales:</p>
                    {allSlots.map(slot => {
                      const isSlotBlocked = (blockedSlots[getDateKey(selectedAdminDate)] || []).includes(slot);
                      return (
                        <div key={slot} className="flex items-center justify-between p-2 rounded bg-[#05111c] border border-rr-silver/10">
                          <span className={`text-xs font-bold flex items-center gap-2 ${isSlotBlocked ? 'text-rr-silver/60 line-through' : 'text-rr-white'}`}>
                            <Clock size={14} className={isSlotBlocked ? 'text-rr-silver/40' : 'text-rr-gold'}/> 
                            {slot}
                          </span>
                          <button 
                            onClick={() => toggleSlotBlock(selectedAdminDate, slot)}
                            className={`w-8 h-4 rounded-full relative transition-colors ${!isSlotBlocked ? 'bg-rr-gold shadow-[0_0_10px_rgba(201,168,76,0.3)]' : 'bg-rr-silver/20'}`}
                          >
                            <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-transform ${!isSlotBlocked ? 'bg-rr-navy-dark translate-x-4' : 'bg-rr-silver/50 translate-x-0.5'}`}></div>
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                <CalendarIcon size={32} className="text-rr-silver/20 mb-2" />
                <p className="text-xs text-rr-silver">Selecciona un día en el calendario para configurar sus horarios disponibles.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
