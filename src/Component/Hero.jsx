import React from 'react'

const Hero = () => {
  return (
 
    <section className="hero-container flex flex-col items-center py-20">
      

      <div className="flex flex-col items-center">
        
     
        <h1 className="text-center text-[44px] font-[900] leading-[50px]">
          A powerful online engagement tool <br />
          that’s intuitive and simple to use.
        </h1>

        <p className="text-center pt-[30px] text-[14px] font-[400] leading-[22px]">
          With stellar one-click reports and unmatched support, see how <br />
          Circle will make a difference in your business.
        </p>

        
        <button className="flex items-center justify-center mt-[30px] gap-2 bg-[#0CBBC7] text-white px-6 py-3 rounded-md font-bold text-[15px] hover:text-[#00c2cb] border-[2px]  hover:border-[#00c2cb] hover:bg-[white] transition-all shadow-md">
          Get started free
          <span className="text-xl font-normal leading-none mb-1">›</span>
        </button>

      </div>

      {/* Images Section: 'flex justify-center' add kiya hai */}
      <div className="hero-images-wrapper flex justify-center  gap-4 mt-10">
    <img src="public\image 38.png" alt="" srcset="" className='rounded-[80px]' />
      </div>

    </section>
  )
}

export default Hero