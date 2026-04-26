import TopHeader from '@/components/TopHeader';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SearchBar from '@/components/SearchBar';
import FeaturesRow from '@/components/FeaturesRow';
import CategoriesSection from '@/components/CategoriesSection';
import FeaturedProjects from '@/components/FeaturedProjects';
import WhyChooseUs from '@/components/WhyChooseUs';
import EnquiryForm from '@/components/EnquiryForm';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFDFD]">
      <TopHeader />
      <Navbar />
      <HeroSection />
      
      {/* Search Bar overlaps the bottom of hero section identically to screenshot */}
      <div className="-mt-[32px] md:-mt-[42px] relative z-20">
        <SearchBar />
      </div>

      <FeaturesRow />
      
      {/* Main Content Area */}
      <section className="w-full max-w-[1400px] mx-auto px-4 lg:px-8 mb-16 relative z-10 mt-2">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-start">
          
          {/* Left Block (Property Categories + Featured Projects + CTA Section) */}
          <div className="lg:col-span-9 flex flex-col gap-8 h-full">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
              {/* Property Categories Sub-Column */}
              <div className="md:col-span-5 flex flex-col h-full w-full">
                <CategoriesSection />
              </div>

              {/* Featured Projects Sub-Column */}
              <div className="md:col-span-7 flex flex-col h-full w-full">
                <FeaturedProjects />
              </div>
            </div>
            
            {/* Placed beside the enquiry form as requested */}
            <div className="mt-2">
               <CTASection />
            </div>
          </div>

          {/* Right Block (Why Choose Us + Enquiry Form) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <WhyChooseUs />
            <EnquiryForm />
          </div>

        </div>
        
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
