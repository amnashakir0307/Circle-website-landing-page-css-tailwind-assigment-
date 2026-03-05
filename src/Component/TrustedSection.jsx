import React from 'react'

const TrustedSection = () => {
  return (
    <section className="main-wrapper">
      
      {/* 1. Trusted By Section (Logos Area) */}
      <div className="trusted-logos-container">
        <p className="flex justify-center items-center text-[15px] ">
          Trusted by <strong>   100,000+ customers   </strong>  in 90+ countries
        </p>
        
        <div className="flex justify-center mb-[22px] mt-[22px] items-center text-[15px]">
     
          <img src="public\image 14.png" alt="Capgemini" className="pt-[9px]" />
          <img src="public\image 15.png" alt="Yamaha" className="pl-[42px]  pt-[9px]" />
          <img src="public\image 17.png" alt="Biocon" className="pl-[42px]  pt-[9px]" />
          <img src="public\image 18.png" alt="Dell" className="pl-[42px]  pt-[9px]" />
          <img src="public\image 14.png" alt="CK Birla" className="pl-[42px]  pt-[9px]" />
          <img src="public\image 15.png" alt="Shell" className="pl-[42px] pt-[9px]" />
        </div>

        {/* Small Badges/Stats underneath logos */}
        <div className="flex justify-between mt-[52px] text-center mx-auto w-[50%] mb-[22px]  items-center text-[15px]">
          <span className="stat-item"><i className='text-sky-800'>✓ 18281</i> signed up last month</span>
          <span className="stat-item"><i className='text-sky-800'> ✓ 18281</i>  & CCPA ready</span>
          <span className="stat-item"><i className='text-sky-800'>✓ Leader</i> Summer 2024</span>
        </div>
      </div>

    

    </section>
  )
}

export default TrustedSection