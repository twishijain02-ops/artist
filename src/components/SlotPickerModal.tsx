import { useState, useRef, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Clock } from 'lucide-react';

interface SlotPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SlotPickerModal({ isOpen, onClose }: SlotPickerModalProps) {
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const [hour, setHour] = useState('06');
  const [minute, setMinute] = useState('00');
  const [ampm, setAmpm] = useState('PM');

  const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
  const periods = ['AM', 'PM'];

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);
  const ampmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        const isMd = window.innerWidth >= 768;
        const itemHeight = isMd ? 56 : 48;
        
        if (hourRef.current) hourRef.current.scrollTop = hours.indexOf(hour) * itemHeight;
        if (minuteRef.current) minuteRef.current.scrollTop = minutes.indexOf(minute) * itemHeight;
        if (ampmRef.current) ampmRef.current.scrollTop = periods.indexOf(ampm) * itemHeight;
      }, 50);
    }
  }, [isOpen]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>, type: 'hour' | 'minute' | 'ampm') => {
    const container = e.currentTarget;
    const isMd = window.innerWidth >= 768;
    const itemHeight = isMd ? 56 : 48;
    const scrollTop = container.scrollTop;
    
    const index = Math.round(scrollTop / itemHeight);
    
    if (type === 'hour' && hours[index]) setHour(hours[index]);
    if (type === 'minute' && minutes[index]) setMinute(minutes[index]);
    if (type === 'ampm' && periods[index]) setAmpm(periods[index]);
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const dateString = clickedDate.toDateString();
    
    if (selectedDates.some(d => d.toDateString() === dateString)) {
      setSelectedDates(selectedDates.filter(d => d.toDateString() !== dateString));
    } else {
      if (selectedDates.length < 12) {
        setSelectedDates([...selectedDates, clickedDate]);
      }
    }
  };

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));

  const isSelected = (day: number) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toDateString();
    return selectedDates.some(selected => selected.toDateString() === d);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[#1A1A1A] w-full max-w-4xl max-h-[90vh] rounded-[32px] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300 overflow-y-auto">
        
        <button onClick={onClose} className="absolute top-2 right-2 md:top-4 md:right-4 z-10 w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
          <X size={18} className="md:w-5 md:h-5" />
        </button>

        {/* Time Picker Section */}
        <div className="w-full md:w-1/3 bg-brand-dark p-6 md:p-10 border-b md:border-b-0 md:border-r border-white/10 flex flex-col items-center shrink-0">
          <div className="flex items-center gap-2 md:gap-3 text-white mb-6 md:mb-10">
            <Clock size={20} className="text-brand-red md:w-6 md:h-6" />
            <h3 className="text-lg md:text-xl font-semibold">Select Time</h3>
          </div>

          <div className="flex items-center justify-center gap-2 h-48 md:h-64 relative w-full">
            {/* Selection Highlight */}
            <div className="absolute top-1/2 -translate-y-1/2 w-full h-12 md:h-14 bg-white/10 rounded-2xl pointer-events-none border border-white/5"></div>
            
            {/* Hours */}
            <div 
              ref={hourRef}
              onScroll={(e) => handleScroll(e, 'hour')}
              className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide px-2 w-16" 
              style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
            >
              <div className="h-[72px] md:h-[100px]"></div>
              {hours.map(h => (
                <div 
                  key={h} 
                  onClick={() => {
                    setHour(h);
                    const isMd = window.innerWidth >= 768;
                    const itemHeight = isMd ? 56 : 48;
                    if (hourRef.current) {
                      hourRef.current.scrollTo({ top: hours.indexOf(h) * itemHeight, behavior: 'smooth' });
                    }
                  }}
                  className={`h-12 md:h-14 flex items-center justify-center snap-center text-2xl md:text-3xl font-mono cursor-pointer transition-colors ${hour === h ? 'text-white font-bold' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {h}
                </div>
              ))}
              <div className="h-[72px] md:h-[100px]"></div>
            </div>

            <div className="text-2xl md:text-3xl text-gray-500 font-mono pb-2">:</div>

            {/* Minutes */}
            <div 
              ref={minuteRef}
              onScroll={(e) => handleScroll(e, 'minute')}
              className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide px-2 w-16" 
              style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
            >
              <div className="h-[72px] md:h-[100px]"></div>
              {minutes.map(m => (
                <div 
                  key={m} 
                  onClick={() => {
                    setMinute(m);
                    const isMd = window.innerWidth >= 768;
                    const itemHeight = isMd ? 56 : 48;
                    if (minuteRef.current) {
                      minuteRef.current.scrollTo({ top: minutes.indexOf(m) * itemHeight, behavior: 'smooth' });
                    }
                  }}
                  className={`h-12 md:h-14 flex items-center justify-center snap-center text-2xl md:text-3xl font-mono cursor-pointer transition-colors ${minute === m ? 'text-white font-bold' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {m}
                </div>
              ))}
              <div className="h-[72px] md:h-[100px]"></div>
            </div>

            {/* AM/PM */}
            <div 
              ref={ampmRef}
              onScroll={(e) => handleScroll(e, 'ampm')}
              className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide px-2 w-16 ml-2" 
              style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
            >
              <div className="h-[72px] md:h-[100px]"></div>
              {periods.map(p => (
                <div 
                  key={p} 
                  onClick={() => {
                    setAmpm(p);
                    const isMd = window.innerWidth >= 768;
                    const itemHeight = isMd ? 56 : 48;
                    if (ampmRef.current) {
                      ampmRef.current.scrollTo({ top: periods.indexOf(p) * itemHeight, behavior: 'smooth' });
                    }
                  }}
                  className={`h-12 md:h-14 flex items-center justify-center snap-center text-lg md:text-xl font-bold cursor-pointer transition-colors ${ampm === p ? 'text-brand-red' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {p}
                </div>
              ))}
              <div className="h-[72px] md:h-[100px]"></div>
            </div>
          </div>
          
          <div className="mt-6 md:mt-8 text-center">
            <p className="text-gray-400 text-xs md:text-sm">Daily at</p>
            <p className="text-white text-xl md:text-2xl font-mono font-bold mt-1">{hour}:{minute} {ampm}</p>
          </div>
        </div>

        {/* Calendar Section */}
        <div className="w-full md:w-2/3 p-4 md:p-10 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-8 gap-4">
              <h3 className="text-xl md:text-2xl font-semibold text-white">Select Dates</h3>
              <div className="flex items-center justify-between sm:justify-end gap-2 md:gap-4 bg-white/5 rounded-full px-3 py-1.5 md:px-4 md:py-2">
                <button onClick={prevMonth} className="text-gray-400 hover:text-white transition-colors p-1">
                  <ChevronLeft size={18} className="md:w-5 md:h-5" />
                </button>
                <span className="text-white text-sm md:text-base font-medium min-w-[100px] md:min-w-[120px] text-center">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button onClick={nextMonth} className="text-gray-400 hover:text-white transition-colors p-1">
                  <ChevronRight size={18} className="md:w-5 md:h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 md:gap-2 mb-4">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                <div key={day} className="text-center text-gray-500 text-xs md:text-sm font-medium py-1 md:py-2">
                  {day}
                </div>
              ))}
              
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="p-1 md:p-2"></div>
              ))}
              
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const selected = isSelected(day);
                const disabled = !selected && selectedDates.length >= 12;
                
                return (
                  <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    disabled={disabled}
                    className={`
                      aspect-square rounded-full flex items-center justify-center text-xs md:text-sm font-medium transition-all mx-auto w-8 h-8 md:w-10 md:h-10
                      ${selected 
                        ? 'bg-brand-red text-white shadow-[0_0_10px_rgba(255,51,0,0.4)] md:shadow-[0_0_15px_rgba(255,51,0,0.4)] scale-110' 
                        : disabled 
                          ? 'text-gray-700 cursor-not-allowed' 
                          : 'text-gray-300 hover:bg-white/10 hover:text-white'
                      }
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-4 md:pt-6 mt-2 md:mt-4 gap-4">
              <p className="text-gray-400 text-xs md:text-sm">
                <span className={selectedDates.length === 12 ? 'text-brand-red font-bold' : 'text-white font-bold'}>
                  {selectedDates.length}
                </span> / 12 days selected
              </p>
              
              <button 
                onClick={onClose}
                disabled={selectedDates.length === 0}
                className="bg-white text-black w-full sm:w-auto px-6 py-3 md:px-8 md:py-3.5 rounded-full text-sm md:text-base font-bold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Secure slots
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
