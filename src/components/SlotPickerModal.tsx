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

  if (!isOpen) return null;

  const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
  const periods = ['AM', 'PM'];

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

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

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[#1A1A1A] w-full max-w-4xl rounded-[32px] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300">
        
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
          <X size={20} />
        </button>

        {/* Time Picker Section */}
        <div className="w-full md:w-1/3 bg-brand-dark p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10 flex flex-col items-center">
          <div className="flex items-center gap-3 text-white mb-10">
            <Clock size={24} className="text-brand-red" />
            <h3 className="text-xl font-semibold">Select Time</h3>
          </div>

          <div className="flex items-center justify-center gap-2 h-64 relative w-full">
            {/* Selection Highlight */}
            <div className="absolute top-1/2 -translate-y-1/2 w-full h-14 bg-white/10 rounded-2xl pointer-events-none border border-white/5"></div>
            
            {/* Hours */}
            <div className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide px-2 w-16" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
              <div className="h-[100px]"></div>
              {hours.map(h => (
                <div 
                  key={h} 
                  onClick={() => setHour(h)}
                  className={`h-14 flex items-center justify-center snap-center text-3xl font-mono cursor-pointer transition-colors ${hour === h ? 'text-white font-bold' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {h}
                </div>
              ))}
              <div className="h-[100px]"></div>
            </div>

            <div className="text-3xl text-gray-500 font-mono pb-2">:</div>

            {/* Minutes */}
            <div className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide px-2 w-16" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
              <div className="h-[100px]"></div>
              {minutes.map(m => (
                <div 
                  key={m} 
                  onClick={() => setMinute(m)}
                  className={`h-14 flex items-center justify-center snap-center text-3xl font-mono cursor-pointer transition-colors ${minute === m ? 'text-white font-bold' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {m}
                </div>
              ))}
              <div className="h-[100px]"></div>
            </div>

            {/* AM/PM */}
            <div className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide px-2 w-16 ml-2" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
              <div className="h-[100px]"></div>
              {periods.map(p => (
                <div 
                  key={p} 
                  onClick={() => setAmpm(p)}
                  className={`h-14 flex items-center justify-center snap-center text-xl font-bold cursor-pointer transition-colors ${ampm === p ? 'text-brand-red' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {p}
                </div>
              ))}
              <div className="h-[100px]"></div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">Daily at</p>
            <p className="text-white text-2xl font-mono font-bold mt-1">{hour}:{minute} {ampm}</p>
          </div>
        </div>

        {/* Calendar Section */}
        <div className="w-full md:w-2/3 p-8 md:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold text-white">Select Dates</h3>
              <div className="flex items-center gap-4 bg-white/5 rounded-full px-4 py-2">
                <button onClick={prevMonth} className="text-gray-400 hover:text-white transition-colors">
                  <ChevronLeft size={20} />
                </button>
                <span className="text-white font-medium min-w-[120px] text-center">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button onClick={nextMonth} className="text-gray-400 hover:text-white transition-colors">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                <div key={day} className="text-center text-gray-500 text-sm font-medium py-2">
                  {day}
                </div>
              ))}
              
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="p-2"></div>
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
                      aspect-square rounded-full flex items-center justify-center text-sm font-medium transition-all
                      ${selected 
                        ? 'bg-brand-red text-white shadow-[0_0_15px_rgba(255,51,0,0.4)] scale-110' 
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
            
            <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-4">
              <p className="text-gray-400 text-sm">
                <span className={selectedDates.length === 12 ? 'text-brand-red font-bold' : 'text-white font-bold'}>
                  {selectedDates.length}
                </span> / 12 days selected
              </p>
              
              <button 
                onClick={onClose}
                disabled={selectedDates.length === 0}
                className="bg-white text-black px-8 py-3.5 rounded-full font-bold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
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
