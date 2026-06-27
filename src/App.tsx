import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Advantages } from './components/Advantages';
import { Promo } from './components/Promo';
import { Directions } from './components/Directions';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans overflow-x-hidden selection:bg-brand-red selection:text-white">
      <Hero />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Stats />
        <Advantages />
      </div>
      
      <Promo />
      
      <div className="bg-white text-black mt-8 md:mt-24 rounded-t-[40px] md:rounded-t-[80px]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-12">
          <Directions />
        </div>
      </div>

      <Footer />
    </div>
  );
}
