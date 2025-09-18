import React, { useState } from 'react'
import logo from "../assets/propics/logo.png"
import { Link } from 'react-router-dom'
import { Search, ShoppingCart } from 'lucide-react'
import logoa from "../assets/propics/logo1.png"
import logoe from "../assets/propics/logo2.png"
export default function Navbar() {
  let [opensearch, setOpenSearch] = useState(false);
  let [opencart, setOpenCart] = useState(false);
  return (
    <div>
      {/* Navbar */}
      <div className="navbar flex justify-between px-15 py-5 bg-black items-center border-b-2 border-gray-500 shadow-xl">
        <div><img src={logo} alt="" className='rounded-full h-15 w-15' /></div>
        <div>
          <ul className='flex justify-between  gap-15 '>
            <li><Link to="/" className='hover:border-b-2 border-golden text-{40px}'>Home</Link></li>
            <li><Link to="/about" className='hover:border-b-2 border-golden text-{40px}'>About</Link></li>
            <li><Link to="/menu" className='hover:border-b-2 border-golden text-{40}'>Menu</Link></li>
            <li><Link to="/products" className='hover:border-b-2 border-golden text-{40px}'>Products</Link></li>
            <li><Link to="/review" className='hover:border-b-2 border-golden text-{40px}'>Review</Link></li>
            <li><Link to="/contact" className='hover:border-b-2 border-golden text-{40px}'>Contact</Link></li>
            <li><Link to="/blogs" className='hover:border-b-2 border-golden text-{40px}'>Blogs</Link></li>
          </ul>
        </div>
        <div className="icons flex justify-between gap-5">
          <div> <Search className='cursor-pointer ' onClick={() => setOpenSearch(!opensearch)} />
          
              <div className={`absolute top-27 right-27 bg-golden p-3 rounded ${opensearch ? "opacity-100" : "opacity-0"}`}>
                <ul className='flex flex-col gap-3 '>
                  <li><input type="text" placeholder='Search here' className={`rounded-lg shadow-lg p-5 outline-none transition-all relative duration-200 text-black z-70 bg-white text-black ${opensearch ? "h-15 w-100" : "h-0 w-0"}`}  /></li>
                  <li><input type="text" placeholder='Synonyms' className={`rounded-lg shadow-lg p-5 outline-none transition-all relative duration-200 text-black z-70 bg-white text-black ${opensearch ? "h-15 w-100" : "h-0 w-0"}`}  /></li>
                  <li><input type="text" placeholder='Meaning' className={`rounded-lg shadow-lg p-5 outline-none transition-all relative duration-200 text-black z-70 bg-white text-black ${opensearch ? "h-15 w-100" : "h-0 w-0"}`}   /></li>
                  <li><input type="text" placeholder='grammer' className={`rounded-lg shadow-lg p-5 outline-none transition-all relative duration-200 text-black z-70 bg-white text-black ${opensearch ? "h-15 w-100" : "h-0 w-0"}`}   /></li>
                </ul>
              </div>
            </div>
          <div>  <ShoppingCart className='cursor-pointer' onClick={()=> setOpenCart(!opencart)} />
          <div className={`bg-white p-5 absolute top-28 right-8 rounded-lg shadow-lg ${opencart ? "opacity-100" : "opacity-0"}`}>
            <ul className='flex flex-col justify-between gap-1'>
              <li className='text-black pb-3 pr-6'><img src={logoa} alt="" className='h-15 w-15 rounded-full inline mr-1'/><span>Cart Item 1</span></li>
              <li className='text-black pb-3 pr-6'><img src={logoe} alt="" className='h-15 w-15 rounded-full inline mr-1'/><span>Cart Item 2</span></li>
              <li className='text-black pb-3 pr-6'><img src={logoa} alt="" className='h-15 w-15 rounded-full inline mr-1'/><span>Cart Item 3</span></li>
              <li className='text-black text-center bg-golden px-3 py-1 rounded'><button >Checkout Items</button></li>
            </ul>
            </div></div>
        </div>
      </div>
      <div className={`h-[100vh] bg-transparent absolute top-0 left-0 right-0 ${opensearch ? "-z-0" : "-z-50"}`} onClick={() => setOpenSearch(false)}></div>
      <div className={`h-[100vh] bg-transparent absolute top-0 left-0 right-0 ${opencart ? "-z-0" : "-z-50"}`} onClick={() => setOpenCart(false)}></div>
    </div>
  )
}



