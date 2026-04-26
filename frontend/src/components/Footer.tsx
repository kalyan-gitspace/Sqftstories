import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#FFFFFF] pt-16 pb-8 px-4 lg:px-8 border-t-[5px] border-[#E11D2E] w-full">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex text-[#E11D2E] items-end pb-1 pr-1 border-b-[3px] border-[#E11D2E] w-[42px] h-[38px] justify-between relative mr-1">
              <div className="w-[8px] h-[18px] bg-[#E11D2E]"></div>
              <div className="w-[8px] h-[26px] bg-[#E11D2E]"></div>
              <div className="w-[8px] h-[34px] bg-[#E11D2E] relative">
                 <div className="absolute -top-[6px] -left-[2px] w-[12px] h-[12px] bg-[#E11D2E] transform rotate-45 clipped-roof"></div>
              </div>
              <div className="absolute bottom-[-3px] left-0 h-[3px] w-[80px] bg-[#E11D2E]"></div>
            </div>
            <div className="flex flex-col ml-1 pl-3 align-bottom">
              <span className="font-heading font-bold text-[18px] uppercase leading-none tracking-[0.02em] text-[#FFFFFF]">Square Feet</span>
              <span className="font-heading font-bold text-[18px] uppercase leading-none tracking-[0.02em] text-[#FFFFFF] mt-0.5">Stories</span>
            </div>
          </div>
          <p className="font-sans text-[13px] text-[#FFFFFF]/60 leading-relaxed">
            Your trusted real estate partner for premium residential and commercial properties. We find your dream property.
          </p>
        </div>
        
        <div className="md:ml-10">
          <h4 className="font-heading font-bold text-[16px] mb-5 text-[#FFFFFF]">Quick Links</h4>
          <ul className="space-y-3 font-sans text-[13px] text-[#FFFFFF]/70">
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Properties</a></li>
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Projects</a></li>
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-heading font-bold text-[16px] mb-5 text-[#FFFFFF]">Property Types</h4>
          <ul className="space-y-3 font-sans text-[13px] text-[#FFFFFF]/70">
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Apartments</a></li>
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Luxury Villas</a></li>
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Commercial Space</a></li>
            <li><a href="#" className="hover:text-[#E11D2E] transition-colors">Open Plots</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-heading font-bold text-[16px] mb-5 text-[#FFFFFF]">Contact Info</h4>
          <ul className="space-y-3 font-sans text-[13px] text-[#FFFFFF]/70">
            <li className="flex items-center gap-2.5">
              <MapPin size={16} className="text-[#E11D2E] flex-shrink-0" />
              <span className="font-sans">Hyderabad, Telangana</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-[#E11D2E] flex-shrink-0" />
              <span className="font-sans">+91 8179792568</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-[#E11D2E] flex-shrink-0" />
              <span className="font-sans">info@sqftstories.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-[12px] text-[#FFFFFF]/50 font-sans">
        <p>&copy; {new Date().getFullYear()} Square Feet Stories - sqftstories.com. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#FFFFFF] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#FFFFFF] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
