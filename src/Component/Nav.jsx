import React from 'react'

const Nav = () => {
  return (
    //
    <nav className="flex justify-between items-center px-16 py-6 bg-white border-b border-gray-100">
      
      <div className="flex-1">
   
        <ul className="flex gap-10 list-none m-0 p-0 text-[15px] text-gray-600 font-medium">
          <li className="hover:text-[#00CFE8]  cursor-pointer">Features</li>
          <li className="hover:text-[#00CFE8]  cursor-pointer">Pricing</li>
          <li className="hover:text-[#00CFE8]  cursor-pointer">Testimonials</li>
          <li className="hover:text-[#00CFE8] cursor-pointer">Resources</li>
        </ul>
      </div>

     
      <div className="flex items-center gap-2">
        <img src="public\Group 127.png" alt="Logo" className="h-9" /> 
      
      </div>

      
      <div className="flex-1 flex justify-end items-center gap-10">
        <ul className="flex gap-8 list-none m-0 p-0 text-[15px] text-gray-600 font-medium">
          <li className="hover:text-[#00CFE8] cursor-pointer">Company</li>
          <li className="hover:text-[#00CFE8] cursor-pointer">Contact</li>
        </ul>
        <button className="border-2 border-[#00CFE8] text-[#00CFE8] px-[50px] py-[10px] rounded-md font-semibold text-[15px] hover:bg-[#00CFE8] hover:text-[white] transition-all">
          Login
        </button>
      </div>
    </nav>
  )
}

export default Nav