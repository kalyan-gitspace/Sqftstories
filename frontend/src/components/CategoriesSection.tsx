import { Building2, Home, Map, Store, Gem, Search } from 'lucide-react';

export default function CategoriesSection() {
  const categories = [
    { name: 'Apartments', icon: <Building2 className="text-[#E11D2E]" size={30} strokeWidth={1.5} /> },
    { name: 'Villas', icon: <Home className="text-[#E11D2E]" size={30} strokeWidth={1.5} /> },
    { name: 'Plots', icon: <Map className="text-[#E11D2E]" size={30} strokeWidth={1.5} /> },
    { name: 'Commercial', icon: <Store className="text-[#E11D2E]" size={30} strokeWidth={1.5} /> },
    { name: 'Luxury Homes', icon: <Gem className="text-[#E11D2E]" size={30} strokeWidth={1.5} /> },
    { name: 'All Properties', icon: <Search className="text-[#E11D2E]" size={30} strokeWidth={1.5} /> },
  ];

  return (
    <div className="w-full">
      <div className="flex justify-between items-end border-b-[1.5px] border-gray-200 mb-6 pb-3 relative">
        <h2 className="font-heading font-bold text-[19px] text-[#111111] leading-none">
          Property Categories
        </h2>
        <div className="absolute -bottom-[2px] left-0 w-24 h-[3px] bg-[#E11D2E]"></div>
      </div>
      
      {/* Arranging as 3 under 3 (2 rows, 3 columns) */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, idx) => (
           <div key={idx} className="bg-[#FFFFFF] border-[1.5px] border-gray-100 rounded-[8px] p-3 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-[0_4px_15px_rgb(0,0,0,0.06)] hover:border-[#E11D2E]/40 transition-all cursor-pointer aspect-square w-full relative overflow-hidden">
             <div className="flex flex-col items-center justify-center h-full w-full gap-3">
               {cat.icon}
               <span className="font-heading font-bold text-[13px] text-[#111111] leading-tight break-normal whitespace-normal text-center w-full px-1">
                 {cat.name}
               </span>
             </div>
           </div>
        ))}
      </div>
    </div>
  );
}
