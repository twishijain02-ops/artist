import { Menu, ChevronDown, X } from 'lucide-react';
import { useState } from 'react';
import { SlotPickerModal } from './SlotPickerModal';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
);

const GoogleMapsIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
);

export function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative w-full h-[700px] md:h-[800px] bg-brand-dark md:rounded-b-[60px] overflow-hidden">
      {/* Background Video */}
      <video 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        src="https://res.cloudinary.com/dm3scoj2q/video/upload/v1782554444/make_it_a_dance_video_giving_t_bg13fl.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Navbar */}
      <div className="absolute top-0 left-0 w-full z-50 p-4 md:p-6 flex justify-center">
        <nav className="flex items-center justify-between px-6 py-3 md:py-4 w-full max-w-[1400px] rounded-full border border-white/30 bg-white/10 backdrop-blur-md shadow-lg">
          <div className="flex items-center gap-2">
            {/* Logo */}
            <img src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782550218/Screenshot_2026-06-27_141704-removebg-preview_hbd0gj.png" alt="Logo" className="h-8 md:h-12 object-contain" />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <button 
                onClick={() => { setIsMenuOpen(!isMenuOpen); setIsContactOpen(false); }}
                className="text-white hover:text-gray-200 transition-colors p-2"
              >
                <Menu size={28} />
              </button>
              
              {/* Desktop Menu */}
              {isMenuOpen && (
                <div className="hidden md:flex absolute top-full right-0 mt-7 w-48 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 overflow-hidden py-2 z-50 flex-col">
                  <a href="#" className="px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">About Us</a>
                  <a href="#" className="px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">Dance Styles</a>
                  <a href="#" className="px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">Instructors</a>
                  <a href="#" className="px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">Schedule</a>
                  <a href="#" className="px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors">Pricing</a>
                </div>
              )}
            </div>

            <div className="relative">
              <button 
                onClick={() => { setIsContactOpen(!isContactOpen); setIsMenuOpen(false); }}
                className="hidden md:flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors"
              >
                Contact us
                <ChevronDown size={16} className={`transition-transform duration-200 ${isContactOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isContactOpen && (
                <div className="absolute top-full right-0 mt-7 w-48 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 overflow-hidden py-1 z-50">
                  <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-white hover:bg-white/20 transition-colors">
                    <WhatsAppIcon />
                    WhatsApp
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-white hover:bg-white/20 transition-colors">
                    <GoogleMapsIcon />
                    View on Map
                  </a>
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full max-w-[1400px] mx-auto px-6 lg:px-12 pb-20 md:pb-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-16 pt-32">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-normal leading-[1.1] max-w-4xl uppercase tracking-tight">
            In 12 years we have<br />
            taught over 7000<br />
            people to dance. Try it!
          </h1>
          
          <div className="flex flex-col gap-6 max-w-md w-full shrink-0">
            <p className="text-sm md:text-base text-gray-300 font-medium leading-relaxed">
              Sign up for a free trial class in any style and lock in the price for your first membership — <span className="text-white font-bold">$30</span> <span className="line-through text-gray-500">$39</span>
            </p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-brand-red text-white w-full py-4 rounded-2xl font-semibold text-lg hover:bg-orange-700 transition-colors"
            >
              Select your custom slots
            </button>
          </div>
        </div>
      </div>

      <SlotPickerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-64 h-full bg-white text-black p-6 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-8">
              <span className="font-bold text-lg">Menu</span>
              <button onClick={() => setIsMenuOpen(false)} className="text-gray-500 hover:text-black transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#" className="text-base font-medium hover:text-brand-red transition-colors">About Us</a>
              <a href="#" className="text-base font-medium hover:text-brand-red transition-colors">Dance Styles</a>
              <a href="#" className="text-base font-medium hover:text-brand-red transition-colors">Instructors</a>
              <a href="#" className="text-base font-medium hover:text-brand-red transition-colors">Schedule</a>
              <a href="#" className="text-base font-medium hover:text-brand-red transition-colors">Pricing</a>
              
              <hr className="my-4 border-gray-200" />
              
              <a href="#" className="flex items-center gap-3 text-base font-medium hover:text-brand-red transition-colors">
                <WhatsAppIcon />
                WhatsApp
              </a>
              <a href="#" className="flex items-center gap-3 text-base font-medium hover:text-brand-red transition-colors">
                <GoogleMapsIcon />
                View on Map
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
