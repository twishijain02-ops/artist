export function Promo() {
  return (
    <div className="relative w-full h-[500px] md:h-[700px] my-12 md:my-24 mx-auto max-w-[1400px] md:rounded-[60px] overflow-hidden">
      {/* Background with red tint */}
      <video 
        className="absolute inset-0 w-full h-full object-cover"
        src="https://res.cloudinary.com/dm3scoj2q/video/upload/v1782553792/mak_them_dance_lering_well_and_e8ynjs.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-brand-red/40 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-transparent to-transparent h-48"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-8 md:p-16 lg:p-24">
        <div className="flex justify-between items-start w-full">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.1] max-w-2xl tracking-tight">
            Discover the bright<br />
            world of dance
          </h2>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mt-auto pt-20">
          <p className="text-sm md:text-base font-medium max-w-md text-gray-200 leading-relaxed">
            Come to a free trial class and feel the energy of dance in one of the 19 styles of the center
          </p>
          <button className="bg-brand-red text-white px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-orange-700 transition-colors w-full md:w-auto shrink-0">
            Try for free
          </button>
        </div>
      </div>
    </div>
  );
}
