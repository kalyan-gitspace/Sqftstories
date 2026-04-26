export default function EnquiryForm() {
  return (
    <div className="bg-[#FFFFFF] rounded-[8px] shadow-[0_2px_15px_rgb(0,0,0,0.06)] border border-gray-100 overflow-hidden transform -translate-y-[6px]">
      <div className="bg-[#E11D2E] py-3 px-5 text-[#FFFFFF] font-heading font-bold text-[15px]">
        Enquire Now
      </div>
      <form className="p-5 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-200 rounded-[4px] text-[13px] py-2.5 px-3 font-sans outline-none focus:border-[#E11D2E] placeholder:text-[#111111]/40 placeholder:font-normal font-normal text-[#111111]"
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full border border-gray-200 rounded-[4px] text-[13px] py-2.5 px-3 font-sans outline-none focus:border-[#E11D2E] placeholder:text-[#111111]/40 placeholder:font-normal font-normal text-[#111111]"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {/* Ensured the select option natively maps strictly to the placeholder weight visually by enforcing text-[#111111]/40 */}
          <select className="w-full border border-gray-200 rounded-[4px] text-[13px] py-2.5 px-3 font-sans outline-none focus:border-[#E11D2E] text-[#111111]/40 font-normal appearance-none bg-white">
            <option className="text-[#111111]/40 font-normal">Select Property</option>
            <option className="text-[#111111] font-normal">Premium Heights</option>
            <option className="text-[#111111] font-normal">Urban Elite</option>
            <option className="text-[#111111] font-normal">Green Valley</option>
          </select>
          <input
            type="text"
            placeholder="Your Message"
            className="w-full border border-gray-200 rounded-[4px] text-[13px] py-2.5 px-3 font-sans outline-none focus:border-[#E11D2E] placeholder:text-[#111111]/40 placeholder:font-normal font-normal text-[#111111]"
          />
        </div>
        <div>
          <textarea
            rows={2}
            placeholder="Your Message"
            className="w-full border border-gray-200 rounded-[4px] text-[13px] py-2.5 px-3 font-sans outline-none focus:border-[#E11D2E] placeholder:text-[#111111]/40 placeholder:font-normal font-normal text-[#111111]"
          ></textarea>
        </div>
        <button
          type="button"
          className="w-full bg-[#E11D2E] hover:bg-[#b91522] text-[#FFFFFF] font-heading font-semibold text-[14px] py-2.5 rounded-[4px] transition-colors flex justify-center items-center gap-2 mt-1 shadow-[0_4px_14px_rgba(225,29,46,0.3)]"
        >
          Submit Enquiry
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </form>
    </div>
  );
}
