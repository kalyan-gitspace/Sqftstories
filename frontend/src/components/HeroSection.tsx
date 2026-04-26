"use client";

import { MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  // 10 extraordinary ultra-premium full-property wide shots (no gate/wall closeups)
  const images = [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2500", // Mansion with pool
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2500", // Modern wide house
    "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=2500", // Full view luxury home
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=2500", // Wide modern cubic house
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2500", // Luxury villa wide shot
    "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2500", // Architectural premium exterior
    "https://images.unsplash.com/photo-1613490908677-2856cb0ed514?auto=format&fit=crop&q=80&w=2500", // Glass duplex
    "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=2500", // Bright luxury villa
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2500", // Multi level contemporary
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2500"  // Premium white house
  ];

  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [prevImageIdx, setPrevImageIdx] = useState(images.length - 1);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevImageIdx(currentImageIdx);
      setCurrentImageIdx((prev) => (prev + 1) % images.length);
    }, 4500); 
    return () => clearInterval(interval);
  }, [images.length, currentImageIdx]);

  return (
    <section className="relative w-full h-[450px] md:h-[550px] lg:h-[600px] flex items-end pb-[70px] bg-[#FDFDFD] z-0 overflow-hidden">
      
      {/* Container holding the carousel images */}
      <div className="absolute inset-0 w-full h-full z-0 bg-[#FDFDFD]">
        <div className="w-[90%] h-full absolute right-0 top-0">
           {images.map((img, idx) => {
             // To ensure a mathematically perfect, visually silent crossfade:
             // 1. The prior image STAYS at opacity-100 but moves to z-index 5.
             // 2. The new image triggers to opacity-100 over exactly 1000ms at z-index 10.
             // 3. Since the transition explicitly binds to 'opacity', the z-index shift occurs instantly
             let stackClass = "opacity-0 z-0";
             if (idx === currentImageIdx) {
               stackClass = "opacity-100 z-10"; 
             } else if (idx === prevImageIdx) {
               stackClass = "opacity-100 z-5"; 
             }

             return (
               <div 
                 key={idx}
                 className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${stackClass}`}
               >
                 {/* Using object-cover to prevent warping, but grabbing incredibly high-res 2500px wide properties to prevent excessive zooming */}
                 <Image
                   src={img}
                   alt="Premium Real Estate Properties"
                   fill
                   priority={idx < 4} 
                   className="object-cover object-center" 
                 />
               </div>
             )
           })}
        </div>
      </div>
      
      {/* Smooth White Gradient mask ensuring seamless blend into text area */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FDFDFD] via-[#FDFDFD] via-40% to-transparent w-full md:w-[95%] z-20 pointer-events-none"></div>
      
      {/* Content Container positioned carefully to reduce gap with Search Bar */}
      <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-8 relative z-30">
        <div className="max-w-xl animate-fade-in-up md:-translate-y-8 lg:-translate-y-4">
          <h1 className="font-heading text-[50px] md:text-[60px] lg:text-[72px] font-bold leading-[1.05] text-[#111111] tracking-tight mb-4">
            Find Your <br />
            <span className="text-[#E11D2E]">Dream Property</span>
          </h1>
          <p className="font-sans text-[#111111]/80 text-[15px] lg:text-[16px] leading-relaxed max-w-[420px] mb-6 font-normal">
            Explore premium residential and commercial properties that match your lifestyle and investment goals.
          </p>
          <div className="flex flex-wrap gap-4 pt-1">
            <button className="bg-[#E11D2E] hover:bg-[#b91522] text-[#FFFFFF] font-heading font-semibold text-[14px] py-3.5 px-8 rounded-[4px] transition-colors shadow-[0_4px_14px_rgba(225,29,46,0.3)]">
              Explore Properties
            </button>
            <button className="bg-[#FFFFFF] border-[1.5px] border-[#E11D2E] text-[#E11D2E] hover:bg-[#fff9f9] font-heading font-semibold text-[14px] py-3.5 px-6 rounded-[4px] transition-colors flex items-center gap-2">
              <MessageCircle size={18} strokeWidth={2} />
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </div>
      
    </section>
  );
}
