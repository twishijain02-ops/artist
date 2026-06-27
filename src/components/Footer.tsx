import { Instagram, Facebook, Youtube, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <div className="sticky bottom-0 w-full z-40 bg-black/90 backdrop-blur-lg border-t border-white/10 px-4 md:px-6 py-3 md:py-4 flex flex-row items-center justify-between gap-2 shadow-2xl">
      <div className="flex items-center gap-4 md:gap-6 text-xs md:text-sm text-gray-300">
        <div className="flex items-center gap-1.5 md:gap-2 hover:text-white transition-colors cursor-pointer">
          <MapPin size={16} className="text-brand-red shrink-0" />
          <span className="hidden sm:inline">Mumbai, IN</span>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2 hover:text-white transition-colors cursor-pointer">
          <Phone size={16} className="text-brand-red shrink-0" />
          <span>+91 98765 43210</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4 md:gap-6">
        <div className="flex items-center gap-2 md:gap-4">
          <a href="#" className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-red transition-colors shrink-0">
            <Instagram size={16} />
          </a>
          <a href="#" className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-red transition-colors shrink-0">
            <Facebook size={16} />
          </a>
          <a href="#" className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-red transition-colors shrink-0">
            <Youtube size={16} />
          </a>
        </div>
        <div className="hidden md:block w-px h-6 bg-white/20"></div>
        <p className="hidden md:block text-xs text-gray-400">
          © 2026 Artist Rhythm. All rights reserved.
        </p>
      </div>
    </div>
  );
}
