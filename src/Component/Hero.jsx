import React from 'react'

const Hero = () => {
  return (
    // 'px-6' aur 'overflow-hidden' add kiya hai taaki scroller na aaye
    <section className="hero-container flex flex-col items-center py-12 md:py-20 px-6 overflow-hidden">
      
      <div className="flex flex-col items-center max-w-full">
        
        {/* Mobile par font size 30px aur desktop par wahi 44px rahega */}
        <h1 className="text-center text-[30px] md:text-[44px] font-[900] leading-[38px] md:leading-[50px] text-[#1b1b1b]">
          A powerful online engagement tool <br className="hidden md:block" />
          that’s intuitive and simple to use.
        </h1>

        {/* Paragraph padding aur wrap control */}
        <p className="text-center pt-[20px] md:pt-[30px] text-[14px] font-[400] leading-[22px] text-gray-600 max-w-[600px]">
          With stellar one-click reports and unmatched support, see how <br className="hidden md:block" />
          Circle will make a difference in your business.
        </p>

        <button className="flex items-center justify-center mt-[30px] gap-2 bg-[#0CBBC7] text-white px-8 py-3 rounded-md font-bold text-[15px] hover:text-[#00c2cb] border-[2px] border-[#0CBBC7] hover:border-[#00c2cb] hover:bg-[white] transition-all shadow-md">
          Get started free
          <span className="text-xl font-normal leading-none mb-1">›</span>
        </button>

      </div>

      {/* Images Section: Mobile par image width control ki hai */}
      <div className="hero-images-wrapper flex justify-center gap-4 mt-10 w-full">
        <img 
          src="/image 38.png" 
          alt="Hero" 
          className='rounded-[20px] md:rounded-[80px] w-full max-w-[900px] h-auto object-contain' 
        />
      </div>

    </section>
  )
}

export default Hero