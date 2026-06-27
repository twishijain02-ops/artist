import { useEffect, useState, useRef } from 'react';

function Counter({ end, duration = 2000, suffix = null }: { end: number, duration?: number, suffix?: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(easeProgress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <div className="py-16 md:py-24">
      {/* Tag */}
      <div className="inline-block border border-gray-600 rounded-full px-5 py-1.5 text-xs text-gray-400 mb-10 uppercase tracking-widest font-medium">
        About us
      </div>
      
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
        <h2 className="text-3xl md:text-5xl font-extrabold uppercase max-w-md leading-[1.1] tracking-tight">
          Artist Rhythm<br />is
        </h2>
        
        <div className="flex flex-wrap md:flex-nowrap justify-center gap-6 md:gap-8 w-full lg:w-auto mt-8 lg:mt-0">
          {/* Circle 1 */}
          <div className="flex flex-col items-center justify-center w-40 h-40 md:w-52 md:h-52 rounded-full border border-gray-600 shrink-0">
            <span className="text-5xl md:text-6xl font-bold mb-1"><Counter end={19} /></span>
            <span className="text-xs text-center text-gray-400 max-w-[120px] leading-tight font-medium">different dance styles</span>
          </div>
          {/* Circle 2 */}
          <div className="flex flex-col items-center justify-center w-48 h-48 md:w-64 md:h-64 rounded-full bg-brand-red shrink-0 z-10 -mx-4 md:-mx-8 lg:-my-4">
            <span className="text-6xl md:text-7xl font-bold mb-1"><Counter end={1300} suffix={<span className="text-2xl md:text-4xl">m²</span>} /></span>
            <span className="text-xs text-center text-white max-w-[140px] leading-tight font-medium">of dance space</span>
          </div>
          {/* Circle 3 */}
          <div className="flex flex-col items-center justify-center w-40 h-40 md:w-52 md:h-52 rounded-full border border-gray-600 shrink-0">
            <span className="text-5xl md:text-6xl font-bold mb-1"><Counter end={10} /></span>
            <span className="text-xs text-center text-gray-400 max-w-[120px] leading-tight font-medium">mins from Berezovaya</span>
          </div>
        </div>
      </div>
    </div>
  );
}
