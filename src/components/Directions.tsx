import { useState } from 'react';
import { X } from 'lucide-react';

const directions = [
  {
    id: 'hiphop',
    title: 'HIP-HOP',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/B-boy_breakdancing.jpg'
  },
  {
    id: 'choreo',
    title: 'CHOREO',
    image: 'https://images.unsplash.com/photo-1546427660-eb346c344ba5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'dancehall',
    title: 'DANCEHALL',
    image: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'vogue',
    title: 'VOGUE',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKaDwDf7wlrywhjlOUmxVM1f1M633mQDIu7qafU6hivpxEmQvjIkWeppiE&s=10'
  }
];

export function Directions() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('');

  const openModal = (style: string) => {
    setSelectedStyle(style);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-[20px] pb-16 md:pt-[20px] md:pb-24">
      <div className="flex flex-col items-start md:items-center mb-16">
        <div className="inline-block border border-gray-300 text-gray-500 rounded-full px-5 py-1.5 text-xs mb-8 uppercase tracking-widest font-medium">
          Styles
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold uppercase text-black text-center max-w-2xl tracking-tight leading-[1.1]">
          Choose your perfect style
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row gap-4 mb-16 max-w-2xl mx-auto">
        <button className="flex-1 bg-brand-red text-white py-5 rounded-2xl font-semibold text-sm hover:bg-orange-700 transition-colors uppercase tracking-wider">
          Adult styles
        </button>
        <button className="flex-1 bg-gray-100 text-gray-500 py-5 rounded-2xl font-semibold text-sm hover:bg-gray-200 transition-colors uppercase tracking-wider">
          Kids styles
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {directions.map((dir) => (
          <div key={dir.id} className="relative h-[350px] md:h-[450px] rounded-[40px] overflow-hidden group">
            <img 
              src={dir.image} 
              alt={dir.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col justify-end h-full">
              <h3 className="text-4xl md:text-5xl font-extrabold text-white uppercase mb-8 tracking-tight">{dir.title}</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-brand-red text-white py-4 px-6 rounded-2xl font-semibold text-sm hover:bg-orange-700 transition-colors">
                  Learn more
                </button>
                <button 
                  onClick={() => openModal(dir.title)}
                  className="flex-1 bg-transparent border border-white/50 text-white py-4 px-6 rounded-2xl font-semibold text-sm hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  Trial class
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lead Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white text-black w-full max-w-md rounded-3xl p-8 relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>
            
            <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">Sign up for trial</h3>
            <p className="text-gray-500 text-sm mb-8">
              Leave your details and we will contact you to confirm your <span className="font-bold text-brand-red">{selectedStyle}</span> trial class.
            </p>
            
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-gray-100 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-red/50 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Phone</label>
                <input 
                  type="tel" 
                  required
                  className="w-full bg-gray-100 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-red/50 transition-all"
                  placeholder="+91 (____) ______"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Age</label>
                <input 
                  type="number" 
                  required
                  min="3"
                  max="100"
                  className="w-full bg-gray-100 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-red/50 transition-all"
                  placeholder="Your age"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-brand-red text-white py-4 rounded-xl font-bold uppercase tracking-wide mt-4 hover:bg-orange-700 transition-colors"
              >
                Submit Request
              </button>
              
              <p className="text-[10px] text-gray-400 text-center mt-4">
                By submitting this form, you agree to our privacy policy.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
