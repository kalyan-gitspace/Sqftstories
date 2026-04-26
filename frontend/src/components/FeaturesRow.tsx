import { Home, ShieldCheck, Award, HeadphonesIcon } from 'lucide-react';

export default function FeaturesRow() {
  const features = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E11D2E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
          <path d="M9 8l2 2 4-4" strokeWidth="2"></path>
        </svg>
      ),
      title: 'Premium Properties',
      desc: 'Handpicked premium properties for you',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E11D2E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7"></circle>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
          <polygon points="12 4 13.1 6.5 15.5 6.8 13.8 8.4 14.2 11 12 9.5 9.8 11 10.2 8.4 8.5 6.8 10.9 6.5" stroke="none" fill="#E11D2E"></polygon>
        </svg>
      ),
      title: 'Trusted Developers',
      desc: 'Verified & trusted developers',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E11D2E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <path d="M9 12l2 2 4-4" strokeWidth="2"></path>
        </svg>
      ),
      title: 'Best Investment',
      desc: 'High return on investment opportunities',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E11D2E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
        </svg>
      ),
      title: 'Expert Support',
      desc: 'Get expert guidance at every step',
    },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-8 py-10 pt-10 my-1">
      <div className="flex flex-col md:flex-row md:divide-x divide-gray-200/50 justify-between">
        {features.map((item, index) => (
          <div key={index} className="flex items-center gap-3.5 py-4 md:py-0 px-2 flex-1 justify-center md:pl-6 first:pl-0">
            <div className="flex-shrink-0">
              {item.icon}
            </div>
            <div className="flex flex-col">
              <h3 className="font-heading font-bold text-[#111111] text-[15px] leading-tight">{item.title}</h3>
              <p className="font-sans text-[#111111]/60 text-[13px] leading-snug mt-0.5 max-w-[170px]">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
