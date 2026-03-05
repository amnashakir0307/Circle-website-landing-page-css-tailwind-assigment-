import React from 'react';

const FeaturesSection = () => {
  return (
    <section className="bg-white py-[80px] px-[20px] md:px-[55px]">
      <div className="max-w-[1200px] mx-auto text-center">
        
        {/* Top Small Label */}
        <p className="text-[#00c2cb] text-[10px] font-bold tracking-[2px] uppercase mb-[10px]">
          Built for people
        </p>

        {/* Main Heading */}
        <h2 className="text-[28px] md:text-[36px] text-[#1b1b1b] mb-[50px]">
          <span className="font-bold">Easy</span> for beginners. <span className="font-bold">Powerful</span> for experts.
        </h2>

        {/* TABS MENU: Border-bottom ke sath */}
        <div className="flex justify-center border-b border-gray-200 mb-[60px] overflow-x-auto">
          <div className="flex gap-[40px] md:gap-[80px] min-w-max">
            {/* Active Tab */}
            <div className="flex items-center gap-[8px] pb-[15px] border-b-[3px] border-[#00c2cb] cursor-pointer">
              <span className="text-[#00c2cb] text-[18px]">📄</span>
              <span className="text-[#1b1b1b] font-bold text-[14px]">Create</span>
            </div>
            {/* Other Tabs */}
            <div className="flex items-center gap-[8px] pb-[15px] border-b-[3px] border-transparent hover:border-gray-300 cursor-pointer transition">
              <span className="text-gray-400 text-[18px]">☀️</span>
              <span className="text-gray-400 font-medium text-[14px]">Distribute</span>
            </div>
            <div className="flex items-center gap-[8px] pb-[15px] border-b-[3px] border-transparent hover:border-gray-300 cursor-pointer transition">
              <span className="text-gray-400 text-[18px]">📁</span>
              <span className="text-gray-400 font-medium text-[14px]">Collect</span>
            </div>
            <div className="flex items-center gap-[8px] pb-[15px] border-b-[3px] border-transparent hover:border-gray-300 cursor-pointer transition">
              <span className="text-gray-400 text-[18px]">📊</span>
              <span className="text-gray-400 font-medium text-[14px]">Analyze</span>
            </div>
          </div>
        </div>

      
        <div className="bg-[#f0feff] rounded-[12px] p-[40px] md:p-[60px] flex flex-col md:flex-row items-center justify-between gap-[50px]">
          
  
          <div className="w-full md:w-[45%] text-left">
            <h3 className="text-[14px] font-bold text-[#00c2cb] mb-[20px]">Create</h3>
            <h4 className="text-[34px] font-bold text-[#1b1b1b] mb-[15px]">Advanced research software</h4>
            <p className="text-[14px] text-gray-500 leading-[1.8] mb-[30px]">
              Ask the right questions and get the answers you need with the most secure and collaborative survey platform on the market featuring powerful logic, sophisticated analytics, and built-in automation and integration.
            </p>
            <button className="bg-[#00c2cb] text-white px-[25px] py-[12px] rounded-[4px] font-semibold text-[14px] hover:text-[#00c2cb] border-[2px]  hover:border-[#00c2cb] hover:bg-[white] transition">
              Get started for free
            </button>
          </div>

          {/* Right Image Container */}
          <div className="w-full md:w-[50%]">
            <div className="relative rounded-[8px] overflow-hidden shadow-xl">
              <img 
                src="data:image/jpeg;base64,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" 
                alt="Create Feature" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;