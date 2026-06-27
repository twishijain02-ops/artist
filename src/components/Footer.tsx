import { Instagram, Facebook, Youtube, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <div className="sticky bottom-0 w-full z-40 bg-black/90 backdrop-blur-lg border-t border-white/10 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
      <div className="flex items-center gap-6 text-sm text-gray-300">
        <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
          <MapPin size={16} className="text-brand-red" />
          <span>Mumbai, IN</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
          <Phone size={16} className="text-brand-red" />
          <span>+91 98765 43210</span>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-red transition-colors">
            <Instagram size={16} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-red transition-colors">
            <Facebook size={16} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-red transition-colors">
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
