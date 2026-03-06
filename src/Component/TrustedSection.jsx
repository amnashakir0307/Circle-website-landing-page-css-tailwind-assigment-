import React from 'react'

const TrustedSection = () => {
  return (
    <section className="main-wrapper overflow-hidden px-4">
      
      <div className="trusted-logos-container py-10">
        <p className="flex justify-center items-center text-[14px] md:text-[15px] text-center">
          Trusted by <strong className="mx-1"> 100,000+ customers </strong> in 90+ countries
        </p>
        
        <div className="flex flex-wrap justify-center mb-[22px] mt-[22px] items-center gap-6 md:gap-x-[42px] text-[15px]">
          <img src="/image 14.png" alt="Capgemini" className="pt-[9px] h-8 md:h-auto object-contain" />
          <img src="/image 15.png" alt="Yamaha" className="pt-[9px] h-8 md:h-auto object-contain" />
          <img src="/image 17.png" alt="Biocon" className="pt-[9px] h-8 md:h-auto object-contain" />
          <img src="/image 18.png" alt="Dell" className="pt-[9px] h-8 md:h-auto object-contain" />
          <img src="/image 14.png" alt="CK Birla" className="pt-[9px] h-8 md:h-auto object-contain" />
          <img src="/image 15.png" alt="Shell" className="pt-[9px] h-8 md:h-auto object-contain" />
        </div>

        <div className="flex flex-wrap justify-center mt-[40px] md:mt-[52px] gap-3 md:gap-10 mx-auto w-full md:w-[80%] mb-[22px] items-center">
          
          <div className="flex items-center gap-2 bg-[#f0feff] border border-[#00CFE8]/20 px-4 py-2 rounded-full shadow-sm">
            <span className="text-[#00CFE8] font-bold text-[14px]">✓</span>
            <span className="text-[12px] md:text-[14px] text-gray-700 font-medium">18281 signed up</span>
          </div>

          <div className="flex items-center gap-2 bg-[#f0feff] border border-[#00CFE8]/20 px-4 py-2 rounded-full shadow-sm">
            <span className="text-[#00CFE8] font-bold text-[14px]">✓</span>
            <span className="text-[12px] md:text-[14px] text-gray-700 font-medium">GDPR & CCPA ready</span>
          </div>

          <div className="flex items-center gap-2 bg-[#f0feff] border border-[#00CFE8]/20 px-4 py-2 rounded-full shadow-sm">
            <span className="text-[#00CFE8] font-bold text-[14px]">✓</span>
            <span className="text-[12px] md:text-[14px] text-gray-700 font-medium">Leader Summer 2024</span>
          </div>

        </div>
      </div>

    </section>
  )
}

export default TrustedSection