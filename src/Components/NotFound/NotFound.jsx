import React from 'react'
import img from "../../../../progect1/src/images/error.png"
import { NavLink, useNavigate } from 'react-router-dom';

export default function NotFound() {
  return (
    <>
      <div className="flex justify-between items-center" >
        <div className="w-full md:w-[50%] text-center">
          <h2 className='tex text-[#2563eb] '>Page not found!</h2>
          <p className='p-3'>That's weird. While we look into the issue, you could do some useful reading: see how to increase productivity with Traqq and manage remote and local employees.</p>
          <NavLink to="/">
          <button type="button" class= "w-[75%] text-white bg-[#2563eb] hover:bg-[#2563eb] focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-[#2563eb]" > Back to Home page </button>
          </NavLink>
        </div>
        <div className="hidden md:block md:w-[50%] ">
          <img src={img} className='block w-full' alt="" />
        </div>
      </div>
    </>)
}
