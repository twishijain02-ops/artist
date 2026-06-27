const advantages = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1502519144081-acca18599776?q=80&w=600&auto=format&fit=crop',
    title: 'AGE DOES NOT MATTER',
    description: 'We have styles for adults, teenagers, and children from 3 years old'
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=600&auto=format&fit=crop',
    title: 'OUR PHILOSOPHY',
    description: 'Our center is led by a world-renowned choreographer and dancer, inspiring our artistic philosophy.'
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=600&auto=format&fit=crop',
    title: 'COMFORT',
    description: 'The center has 6 comfortable halls with stylish design and the most modern equipment'
  }
];

export function Advantages() {
  return (
    <div className="py-16 md:py-24">
      {/* Tag */}
      <div className="inline-block border border-gray-600 rounded-full px-5 py-1.5 text-xs text-gray-400 mb-10 uppercase tracking-widest font-medium">
        Advantages
      </div>
      
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase mb-16 max-w-4xl leading-[1.1] tracking-tight">
        Why our center is the<br />
        perfect place <span className="text-brand-red">for you?</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
        {advantages.map((adv) => (
          <div key={adv.id} className="flex flex-col group cursor-pointer">
            <div className="relative h-[320px] md:h-[280px] lg:h-[360px] w-full rounded-[32px] overflow-hidden mb-8">
              <img 
                src={adv.image} 
                alt={adv.title} 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
              />
              <div className="absolute top-6 left-6 w-8 h-8 rounded-full border border-white/50 flex items-center justify-center text-xs font-semibold backdrop-blur-md bg-black/30">
                {adv.id}
              </div>
            </div>
            <h3 className="text-2xl font-bold uppercase mb-4 tracking-tight">{adv.title}</h3>
            <p className="text-[15px] text-gray-400 leading-relaxed max-w-sm">
              {adv.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
