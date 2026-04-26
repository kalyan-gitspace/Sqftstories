import Link from 'next/link';

export default function Navbar() {
  const navItems = [
    { name: 'Home', href: '#', active: true },
    { name: 'Properties', href: '#', dropdown: true },
    { name: 'Categories', href: '#', dropdown: true },
    { name: 'Projects', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Investment Opportunities', href: '#' },
    { name: 'Contact Us', href: '#' },
  ];

  return (
    <nav className="bg-[#FFFFFF] sticky top-0 z-50 py-3.5 px-4 lg:px-8 flex items-center justify-between shadow-[0_4px_20px_rgb(0,0,0,0.05)] w-full">
      <div className="flex items-center space-x-2 flex-shrink-0 cursor-pointer">
        <div className="flex text-[#E11D2E] items-end pb-1 pr-1 border-b-[3px] border-[#E11D2E] w-[42px] h-[38px] justify-between relative mr-1">
          <div className="w-[8px] h-[18px] bg-[#E11D2E]"></div>
          <div className="w-[8px] h-[26px] bg-[#E11D2E]"></div>
          <div className="w-[8px] h-[34px] bg-[#E11D2E] relative">
             <div className="absolute -top-[6px] -left-[2px] w-[12px] h-[12px] bg-[#E11D2E] transform rotate-45"></div>
          </div>
          <div className="absolute bottom-[-3px] left-0 h-[3px] w-[80px] bg-[#E11D2E]"></div>
        </div>
        <div className="flex flex-col ml-1 pl-3 align-bottom">
          <span className="font-heading font-extrabold text-[19px] uppercase leading-[1.05] tracking-[0.02em] text-[#111111]">Square Feet</span>
          <span className="font-heading font-extrabold text-[19px] uppercase leading-[1.05] tracking-[0.02em] text-[#111111] mt-0.5">Stories</span>
          <span className="text-[10px] text-gray-500 tracking-wider mt-0.5 font-sans font-medium">sqftstories.com</span>
        </div>
      </div>

      <div className="hidden lg:flex flex-row items-center space-x-8 flex-1 justify-center relative top-0.5">
        {navItems.map((item) => (
          <div key={item.name} className="relative flex flex-col items-center">
             <Link
               href={item.href}
               className={`font-sans font-semibold text-[15px] transition-colors flex items-center gap-1.5 hover:text-[#E11D2E] ${
                 item.active ? 'text-[#E11D2E]' : 'text-[#333333]'
               }`}
             >
               {item.name}
               {item.dropdown && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 mt-0.5"><path d="m6 9 6 6 6-6"/></svg>
               )}
             </Link>
             {item.active && (
               <span className="absolute -bottom-[22px] w-[30px] h-[2.5px] bg-[#E11D2E]"></span>
             )}
          </div>
        ))}
      </div>

      <div className="hidden md:block flex-shrink-0">
        <button className="bg-[#E11D2E] hover:bg-[#b91522] text-[#FFFFFF] font-heading font-bold text-[14px] py-3 px-8 rounded-[4px] transition-colors shadow-[0_4px_14px_rgba(225,29,46,0.3)]">
          Book a Site Visit
        </button>
      </div>
    </nav>
  );
}
