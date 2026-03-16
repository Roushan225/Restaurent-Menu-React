import React, { useState } from 'react'
import Button from './button';
import './style.css'
const Navbar = ({ onNavClick, all, search, filterPrice }) => {


  const [selected,setSelected]=useState("");
  const price = [20, 40, 60, 100, 180];


  return (
    <>
      <div className='navsection w-[100vw] flex justify-center items-center '>
        <img src="/images/logo.png" alt="" className='w-32 mr-10 mt-4' />
        <div className='navbar p-4 flex justify-center items-center mt-4 gap-5 rounded-3xl px-16'>
          <button className={`text-xl btn `} 
          onClick={() => {onNavClick("breakfast")}} >
            Breakfast
          </button>
          <button className='text-xl btn' onClick={() => onNavClick("lunch")} >
            Lunch
          </button>
          <button className='text-xl btn' onClick={() => onNavClick("evening")} >
            Evening
          </button>
          <button className='text-xl btn' onClick={() => onNavClick("dinner")} >
            Dinner
          </button>
          <button className='text-xl btn' onClick={() => all("All")} >
            All
          </button>
        </div>
        <input type="text" placeholder='Search Food . . .' className='text-lg h-12 p-6 w-80 border-2 border-red-600 rounded-lg ml-8 text-black'
          onKeyDown={(e) => {
            
            if (e.key = "Enter") {
              search(e.target.value)
            }

          }
          }
        />
        <select name="" id="" onChange={(e) => filterPrice(e.target.value)}
          className='pricebtn w-24 h-12  text-black ml-4 rounded-md px-5'

        >
          <option value="all">Price</option>
          <option value="10" >10</option>
          <option value="20" >20</option>
          <option value="60" >60</option>
          <option value="100" >100</option>
          <option value="200" >200</option>
        </select>


      </div>
    </>
  )
}

export default Navbar;

