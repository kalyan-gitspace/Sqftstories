import { CheckCircle2 } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    'Wide range of properties',
    'Transparent deals',
    'Legal & financial assistance',
    'After sales support',
    '100% customer satisfaction'
  ];

  return (
    <div className="bg-[#FFFFFF] rounded-t-[8px] rounded-b-[8px] border border-gray-100 shadow-[0_2px_15px_rgb(0,0,0,0.06)] p-6 mb-6 relative overflow-hidden h-[250px]">
      <h2 className="font-heading font-bold text-[17px] text-[#111111] mb-5">Why Choose Us?</h2>
      <ul className="space-y-3.5 relative z-10">
        {points.map((point, idx) => (
          <li key={idx} className="flex items-center gap-3">
            <CheckCircle2 size={16} className="text-[#E11D2E] flex-shrink-0" fill="#E11D2E" color="#ffffff" />
            <span className="font-sans text-[13px] text-[#111111]/80 leading-none">{point}</span>
          </li>
        ))}
      </ul>
      {/* Cityscape decorative icon inside Why Choose Us matching the screenshot exactly */}
      <div className="absolute -right-4 -bottom-4 text-[#E11D2E] opacity-[0.15]">
        <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 22v-6h4v6"></path><path d="M4 22v-8h16v8"></path><path d="M12 4v10"></path><path d="M8 8v6"></path><path d="M16 10v4"></path>
        </svg>
      </div>
    </div>
  );
}
