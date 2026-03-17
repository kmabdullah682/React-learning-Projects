import { Heart, Menu, ShoppingCart } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContextProvider'

const SearchBar = () => {

    const [isFilled, setIsFilled] = useState(false)
    const [filledColor, setFilledColor] = useState("white")

    const controlFill = () => {
        if (isFilled) setFilledColor("pink")
        if (!isFilled) setFilledColor("white");
    }


    const { searchContent , setSearchContent , addToCart , setSideBarOpened} = useContext(ShopContext);


  return (
    <nav className='w-full h-20 border-b border-black p-4 text-black flex items-center justify-between'>
      <button type='button' className='md:hidden lg:hidden bg-white h-10 w-10 flex items-center justify-center rounded-full cursor-pointer' onClick={() => setSideBarOpened((prev) => !prev)}><Menu size={30}/></button>
      <input type="text" placeholder='Search watches ....' className='w-90 ml-10 bg-gray-700 text-white text-xl px-3 py-2 rounded-md outline-none border border-white duration-500 focus:ring-2 focus:ring-blue-500 mr-5' value={searchContent} onChange={(e) => setSearchContent(e.target.value)}/>

      <div className='flex items-center gap-7 mr-10'>
        <Heart size={30} fill={filledColor} className='cursor-pointer' onClick={() => {
            setIsFilled((prev) => !prev);
            controlFill();
        }}/>
        <div className='relative'>
          <ShoppingCart size={30} className='cursor-pointer'/>
          <div className='absolute  bg-orange-600 h-6 w-6 flex items-center justify-center rounded-full top-5 left-5'>{addToCart}</div>
        </div>
      </div>

    </nav>
  )
}

export default SearchBar
