import { MapPin, Building2, IndianRupee, User, Search } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-8">
      <div className="bg-[#FFFFFF] rounded-xl shadow-[0_10px_40px_rgb(0,0,0,0.08)] flex flex-col md:flex-row p-3 items-center w-full border border-gray-100/50">
        
        <div className="flex items-center gap-3 flex-1 px-5 border-r border-gray-100 hidden md:flex h-12">
          <MapPin className="text-[#111111]/60" size={20} strokeWidth={1.5} />
          <div className="flex flex-col w-full">
            <span className="font-heading font-bold text-[14px] text-[#111111]">Location</span>
            <select className="font-sans text-[#111111]/50 text-[13px] outline-none bg-transparent w-full cursor-pointer appearance-none p-0 h-auto">
              <option>Select Location</option>
              <option>Gachibowli</option>
              <option>Kokapet</option>
              <option>Tellapur</option>
            </select>
          </div>
          <div className="pointer-events-none self-end pb-1 opacity-50">
             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-1 px-5 border-r border-gray-100 hidden md:flex h-12">
          <Building2 className="text-[#111111]/60" size={20} strokeWidth={1.5} />
          <div className="flex flex-col w-full">
            <span className="font-heading font-bold text-[14px] text-[#111111]">Property Type</span>
            <select className="font-sans text-[#111111]/50 text-[13px] outline-none bg-transparent w-full cursor-pointer appearance-none p-0 h-auto">
              <option>Select Type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Plot</option>
            </select>
          </div>
          <div className="pointer-events-none self-end pb-1 opacity-50">
             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-1 px-5 border-r border-gray-100 hidden md:flex h-12">
          <IndianRupee className="text-[#111111]/60" size={20} strokeWidth={1.5} />
          <div className="flex flex-col w-full">
            <span className="font-heading font-bold text-[14px] text-[#111111]">Budget</span>
            <select className="font-sans text-[#111111]/50 text-[13px] outline-none bg-transparent w-full cursor-pointer appearance-none p-0 h-auto">
              <option>Min Price - Max Price</option>
              <option>50 Lacs - 1 Cr</option>
              <option>1 Cr - 3 Cr</option>
            </select>
          </div>
          <div className="pointer-events-none self-end pb-1 opacity-50">
             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-1 px-5 hidden md:flex h-12 mr-2">
          <User className="text-[#111111]/60" size={20} strokeWidth={1.5} />
          <div className="flex flex-col w-full">
            <span className="font-heading font-bold text-[14px] text-[#111111]">Developer</span>
            <select className="font-sans text-[#111111]/50 text-[13px] outline-none bg-transparent w-full cursor-pointer appearance-none p-0 h-auto">
              <option>Select Developer</option>
              <option>My Home</option>
              <option>Aparna</option>
            </select>
          </div>
          <div className="pointer-events-none self-end pb-1 opacity-50">
             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        <button className="bg-[#E11D2E] hover:bg-[#b91522] text-[#FFFFFF] font-heading font-semibold text-[14px] py-4 h-[52px] px-8 rounded-lg flex items-center justify-center gap-2 w-full md:w-auto whitespace-nowrap transition-colors flex-shrink-0 shadow-[0_4px_14px_rgba(225,29,46,0.3)]">
          <Search size={18} />
          <span>Search Properties</span>
        </button>

      </div>
    </div>
  );
}
