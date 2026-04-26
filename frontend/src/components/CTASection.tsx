import { CalendarDays, CalendarCheck, MessageCircle } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="w-full">
      <div className="bg-[#111111] rounded-[8px] py-5 px-6 lg:py-6 lg:px-8 flex flex-col xl:flex-row items-center justify-between gap-5 w-full relative overflow-hidden shadow-[0_10px_40px_rgb(0,0,0,0.15)]">
        
        {/* Subtle decorative background graphic on the left */}
        <div className="absolute top-0 left-0 bottom-0 w-[5px] bg-[#E11D2E]"></div>
        
        <div className="flex items-center gap-4 relative z-10 w-full xl:w-auto pl-1">
          <div className="bg-[#E11D2E] rounded-[8px] p-2.5 flex-shrink-0">
             <CalendarDays size={28} color="#FFFFFF" strokeWidth={1.5} />
          </div>
          <div className="flex flex-col">
            <h2 className="font-heading font-bold text-[20px] md:text-[22px] text-[#FFFFFF] leading-tight tracking-[0.01em]">
              Book a Site Visit /
              <br className="hidden md:block" />
               Contact Our Advisor
            </h2>
            <p className="font-sans text-[#FFFFFF]/70 mt-1 text-[13px]">
              Schedule a visit to your favorite property with our expert.
            </p>
          </div>
        </div>

        <div className="flex flex-row gap-3 w-full xl:w-auto relative z-10 mt-2 xl:mt-0">
          <button className="bg-[#E11D2E] hover:bg-[#b91522] text-[#FFFFFF] font-heading font-semibold text-[13px] h-[44px] px-5 rounded-[4px] flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02] whitespace-nowrap shadow-[0_4px_14px_rgba(225,29,46,0.3)] flex-1 xl:flex-none">
            <CalendarCheck size={16} className="hidden sm:block" />
            Book a Site Visit
          </button>
          <button className="bg-transparent border border-gray-600 text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-white/10 font-heading font-semibold text-[13px] h-[44px] px-5 rounded-[4px] flex items-center justify-center gap-1.5 transition-all whitespace-nowrap flex-1 xl:flex-none">
            <MessageCircle size={16} className="hidden sm:block" />
            Chat on WhatsApp
          </button>
        </div>

      </div>
    </section>
  );
}
