import React from 'react';

const TestimonialImageSection = () => {
  return (
    <section className="bg-white py-[60px] md:py-[100px] px-[20px] md:px-[55px] font-sans">
      
      <div className="max-w-[1000px] mx-auto">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-[40px] md:gap-[80px]">
          
          {/* UI Same: Mobile pe w-full aur margin 0, Desktop pe aapka w-[25%] aur ml-[25px] */}
          <div className="w-full ml-0 md:w-[25%] md:ml-[25px] lg:md:w-[45%] m-auto text-left order-2 md:order-1">
            <p className="text-[#00c2cb] text-[10px] font-bold tracking-[2px] uppercase mb-[15px]">
              Our Promise
            </p>
            <h2 className="text-[32px] md:text-[42px] font-medium text-[#1b1b1b] leading-[1.2] mb-[25px]">
              Tool <span className="font-bold">built for people.</span>
            </h2>
            
            <p className="text-[15px] text-gray-500 leading-[1.8] mb-[20px]">
              Whether you want to edit your Google Docs, resolve Jira issues, or collaborate over Zoom.
              resolve Jira issues,
            </p>
            
            <p className="text-[15px] text-gray-500 leading-[1.8] mb-[35px]">
              Circle has 100+ integrations with tools you already use and love.
            </p>

            <button className="bg-[#00c2cb] text-white px-[30px] py-[13px] rounded-[4px] font-semibold text-[14px] hover:text-[#00c2cb] border-[2px] hover:border-[#00c2cb] hover:bg-[white] transition shadow-md">
              Get started free
            </button>
          </div>

          <div className="w-full md:w-[55%] order-1 md:order-2">
            <div className="relative rounded-[15px] overflow-hidden shadow-2xl">
              <img 
                src="/Screenshot 2022-08-31 at 12.37 1.png" 
                alt="People working in office" 
                className="w-full h-auto object-cover min-h-[300px] md:min-h-[350px]"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default TestimonialImageSection;