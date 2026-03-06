import React, { useState } from 'react'

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // 'w-full overflow-hidden' add kiya hai taaki scroller na aaye
    <nav className="w-full flex justify-between items-center px-4 md:px-16 py-6 bg-white border-b border-gray-100 relative z-50 overflow-hidden">
      
      {/* LEFT: Desktop Links (Hidden on Mobile) */}
      <div className="hidden lg:flex flex-1">
        <ul className="flex gap-6 xl:gap-10 list-none m-0 p-0 text-[15px] text-gray-600 font-medium">
          <li className="hover:text-[#00CFE8] cursor-pointer whitespace-nowrap">Features</li>
          <li className="hover:text-[#00CFE8] cursor-pointer whitespace-nowrap">Pricing</li>
          <li className="hover:text-[#00CFE8] cursor-pointer whitespace-nowrap">Testimonials</li>
          <li className="hover:text-[#00CFE8] cursor-pointer whitespace-nowrap">Resources</li>
        </ul>
      </div>

      {/* CENTER: Logo (Properly Centered) */}
      <div className="flex items-center justify-center lg:flex-none">
        <img src="/Group 127.png" alt="Logo" className="h-8 md:h-9" /> 
      </div>

      {/* RIGHT: Desktop Buttons (Hidden on Mobile) */}
      <div className="hidden lg:flex flex-1 justify-end items-center gap-6 xl:gap-10">
        <ul className="flex gap-8 list-none m-0 p-0 text-[15px] text-gray-600 font-medium">
          <li className="hover:text-[#00CFE8] cursor-pointer">Company</li>
          <li className="hover:text-[#00CFE8] cursor-pointer">Contact</li>
        </ul>
        <button className="border-2 border-[#00CFE8] text-[#00CFE8] px-8 py-2 rounded-md font-semibold text-[15px] hover:bg-[#00CFE8] hover:text-white transition-all whitespace-nowrap">
          Login
        </button>
      </div>

      {/* MOBILE HAMBURGER BUTTON */}
      <div className="lg:hidden flex items-center">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-[#1b1b1b] text-3xl focus:outline-none p-2"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* MOBILE MENU DRAWER (Mobile Drawer Fixed) */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col p-8 gap-6 lg:hidden z-50">
          <ul className="flex flex-col gap-5 list-none m-0 p-0 text-[18px] text-gray-700 font-medium">
            <li className="hover:text-[#00CFE8] cursor-pointer" onClick={() => setIsOpen(false)}>Features</li>
            <li className="hover:text-[#00CFE8] cursor-pointer" onClick={() => setIsOpen(false)}>Pricing</li>
            <li className="hover:text-[#00CFE8] cursor-pointer" onClick={() => setIsOpen(false)}>Testimonials</li>
            <li className="hover:text-[#00CFE8] cursor-pointer" onClick={() => setIsOpen(false)}>Resources</li>
            <hr className="border-gray-50" />
            <li className="hover:text-[#00CFE8] cursor-pointer" onClick={() => setIsOpen(false)}>Company</li>
            <li className="hover:text-[#00CFE8] cursor-pointer" onClick={() => setIsOpen(false)}>Contact</li>
          </ul>
          <button className="w-full border-2 border-[#00CFE8] text-[#00CFE8] py-4 rounded-md font-bold text-[16px]">
            Login
          </button>
        </div>
      )}
    </nav>
  )
}

export default Nav