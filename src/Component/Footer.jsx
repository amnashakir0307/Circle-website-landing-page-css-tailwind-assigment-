import React from 'react';

const Footer = () => {
  return (

    <footer className="bg-[#1b1b1b] text-white pt-[60px] pb-[40px] px-[20px] md:px-[55px] font-sans">
      
      
      <div className="max-w-[1920px] mx-auto">
        
 
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start border-b border-gray-800 pb-[60px] gap-y-[40px]">
          
          <div className="flex flex-col items-center ml-[15px] m-auto md:items-start text-center md:text-left md:pt-[30px]">
            <img 
              src="public/Mask group.png" 
              alt="Map" 
              className="w-[160px] md:w-[220px] opacity-90" 
            />
            <p className="text-[10px] md:text-[11px] text-gray-500 mt-[10px]">
              Made with lots of ❤️ in <span className="text-gray-300">San Francisco</span>
            </p>
          </div>

          {/* RIGHT: Links Section */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-[30px] sm:gap-x-[60px] lg:gap-x-[120px] gap-y-[30px] w-full md:w-auto">
            
            {/* Products */}
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-[12px] md:text-[14px] font-bold mb-[25px] tracking-[1px] text-gray-100 uppercase">Products</h4>
              <ul className="text-gray-400 text-[13px] space-y-[15px] text-center md:text-left">
                <li className="hover:text-cyan-400 cursor-pointer transition">Delta</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Sigma</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Zeta</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Alpha</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Acumen</li>
              </ul>
            </div>

         
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-[12px] md:text-[14px] font-bold mb-[25px] tracking-[1px] text-gray-100 uppercase">Resources</h4>
              <ul className="text-gray-400 text-[13px] space-y-[15px] text-center md:text-left">
                <li className="hover:text-cyan-400 cursor-pointer transition">Help</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Videos</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Webinars</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Request Demo</li>
              </ul>
            </div>

     
            <div className="flex flex-col items-center md:items-start col-span-2 sm:col-span-1">
              <h4 className="text-[12px] md:text-[14px] font-bold mb-[25px] tracking-[1px] text-gray-100 uppercase">Company</h4>
              <ul className="text-gray-400 text-[13px] space-y-[15px] text-center md:text-left">
                <li className="hover:text-cyan-400 cursor-pointer transition">About Us</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Careers</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Team</li>
                <li className="hover:text-cyan-400 cursor-pointer transition">Contact</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-[30px] flex flex-col md:flex-row items-center justify-between gap-y-[20px]">
          
          <div className="md:w-1/3 flex justify-center md:justify-start order-3 md:order-1">
            <p className="text-gray-500 text-[11px]">
              © 2022 Circle. All rights reserved.
            </p>
          </div>

          <div className="md:w-1/3 flex justify-center order-1 md:order-2">
            <div className="flex gap-[12px]">
              <div className="w-[30px] h-[30px] border border-gray-700 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer">
                <span className="text-[11px] font-bold">in</span>
              </div>
              <div className="w-[30px] h-[30px] border border-gray-700 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer">
                <span className="text-[11px] font-bold">t</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/3 flex justify-center md:justify-end order-2 md:order-3">
            <div className="flex gap-[15px] sm:gap-[25px] text-[10px] md:text-[11px] text-gray-500">
              <span className="hover:text-white cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer">Data & Security</span>
              <span className="hover:text-white cursor-pointer">Terms</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;