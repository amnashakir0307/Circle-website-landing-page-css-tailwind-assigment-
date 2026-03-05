import React from 'react';

const LaptopSection = () => {
  return (
    <section className="bg-white py-[60px] md:py-[100px] px-[20px] md:px-[55px]">
      <div className="max-w-[923px] mx-auto">
        
      
        <div className="flex flex-col md:flex-row items-center justify-between gap-[30px] md:gap-[80px]">
          
        
          <div className="w-full md:w-[50%] text-center md:text-left order-2 md:order-1">
            <h2 className="text-[32px] md:text-[45px] font-bold text-[#1b1b1b] leading-[1.2] mb-[20px]">
              Looking for a <span className="text-[#00c2cb]">solution</span> <br />
              for your business?
            </h2>
            
            <p className="text-[14px] md:text-[16px] text-gray-500 mb-[35px] max-w-[500px] mx-auto md:mx-0">
              Check out Sogolytics enterprise feedback and experience management platform.
            </p>

 
            <div className="flex flex-col sm:flex-row gap-[15px] justify-center md:justify-start">
              <button className="bg-[#00c2cb] text-white px-[30px] py-[12px] rounded-[4px] font-semibold text-[14px] hover:text-[#00c2cb] border-[2px]  hover:border-[#00c2cb] hover:bg-[white] transition">
                Learn more
              </button>
              <button className="border border-[#00c2cb] text-[#00c2cb] px-[30px] py-[12px] rounded-[4px] font-semibold   hover:text-[white] border-[2px]  hover:border-[white] hover:bg-[#10e6f1]  text-[14px]  transition">
                Schedule a consultation
              </button>
            </div>
          </div>

          <div className="w-full md:w-[50%] order-1 md:order-2">
            <div className="relative">
         
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqRF8zbX_D6kR0UDh-rtukmk6jBhsPIqwRYA&s" 
                alt="Business Solution" 
                className="w-full h-auto rounded-[8px] shadow-lg object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LaptopSection;