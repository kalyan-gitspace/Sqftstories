import Image from 'next/image';

export default function FeaturedProjects() {
  const projects = [
    {
      title: 'Premium Heights',
      location: 'Gachibowli, Hyderabad',
      price: '₹ 85 Lacs Onwards',
      img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Urban Elite',
      location: 'Kokapet, Hyderabad',
      price: '₹ 1.25 Cr Onwards',
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Green Valley',
      location: 'Tellapur, Hyderabad',
      price: '₹ 65 Lacs Onwards',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <div className="w-full">
      <div className="flex justify-between items-end border-b-[1.5px] border-gray-200 mb-6 pb-3 relative">
        <h2 className="font-heading font-bold text-[19px] text-[#111111] leading-none">
          Featured Projects
        </h2>
        <a href="#" className="font-sans text-[#E11D2E] text-[13px] font-medium hover:underline leading-none">
          View All
        </a>
        <div className="absolute -bottom-[2px] left-0 w-16 h-[3px] bg-[#E11D2E]"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((proj, idx) => (
          <div key={idx} className="bg-[#FFFFFF] rounded-[8px] overflow-hidden shadow-[0_2px_10px_rgb(0,0,0,0.04)] border-[1.5px] border-gray-100 group flex flex-col h-full w-full">
            <div className="relative h-[160px] w-full overflow-hidden flex-shrink-0 bg-gray-100">
              <Image 
                src={proj.img} 
                alt={proj.title} 
                fill 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <div className="p-4 bg-[#FFFFFF] flex flex-col flex-grow">
              <h3 className="font-heading font-extrabold text-[15px] text-[#111111] leading-tight">{proj.title}</h3>
              <p className="font-sans text-[12px] text-gray-500 mt-1">{proj.location}</p>
              <div className="mt-auto pt-3 font-heading font-bold text-[#E11D2E] text-[14px]">
                {proj.price}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
