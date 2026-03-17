import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContextProvider'
import { X } from 'lucide-react';

const Sidebar = () => {

    const { selectedCategory,  setSelectedCategory , selectedPrice , setSelectedPrice ,  setSorts , sideBarOpened , setSideBarOpened} = useContext(ShopContext);
    
  return (
    <aside className={`bg-gray-100 h-screen border-r border-black p-5 ${sideBarOpened ? "absolute" : "hidden"} md:flex flex-col items-center gap-10 text-black`}>
        { sideBarOpened && <button className='cursor-pointer' onClick={() => setSideBarOpened(!sideBarOpened)}><X /></button> }
        <div className='flex flex-col gap-12'>

            <div className='flex flex-col gap-4'>

                <h3 className='text-xl font-bold mb-2 text-center'>Categories</h3>
                <hr className='w-full mb-3 text-gray-600'/>

                <div className='flex items-center gap-3'>
                    <input type="radio" name="radio-1" className="radio radio-info" value={"All"} onChange={(e) => setSelectedCategory(e.target.value)}/>
                    <label className='font-bold text-lg'>All</label>
                </div>

                {["Casual" , "Luxury" , "Sports" , "Smartwatch"].map((data , idx) => (
                    <div className='flex items-center gap-3' key={idx}>
                        <input type="radio" name="radio-1" checked={selectedCategory === data} className="radio radio-info" value={data} onChange={(e) => setSelectedCategory(e.target.value)}/>
                        <label className='font-bold text-lg'>{data}</label>
                    </div>
                ))}

            </div>

            <div className='flex flex-col gap-4'>
                <h3 className='text-xl font-bold mb-2 text-center'>Price</h3>
                <hr className='w-full mb-3 text-gray-600'/>

                <div className='flex flex-col items-center gap-4'>
                    <input type="range" min={0} max="600" value={selectedPrice} className="range range-info" onChange={(e) => setSelectedPrice(e.target.value)}/>
                    <h4 className='bg-blue-700 text-white font-bold text-xl px-4 py-3 rounded-md'>Current Price : {selectedPrice}</h4>
                </div>
            </div>


            <div>
                <select defaultValue="Sort" className="select select-info bg-white font-semibold" onChange={(e) => setSorts(e.target.value)}>
                    <option disabled={true}>Sort pricing</option>
                    <option value="low-high">Low - High</option>
                    <option value="high-low">High - low</option>
                </select>
            </div>

        </div>

    </aside>
  )
}

export default Sidebar
