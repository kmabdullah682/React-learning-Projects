import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContextProvider'

const Card = ({ product }) => {

  const { addToCart , setAddToCart } = useContext(ShopContext)


  return (
    <div className='bg-white text-black h-130 shadow-lg rounded-md duration-500 hover:scale-95'>
      <img src={product.image} alt="productImage" className='h-50 w-full object-cover rounded-tl-md rounded-tr-md'/>
      <div className='p-5'>
        <h5 className='font-bold mb-10'>{product.title}</h5>
        <div className='flex items-center'>
            <div className='flex flex-col gap-2 mb-5'>
              <span>Ratings : {product.ratings}k</span>
              <span>Category : {product.category}</span>
              <span>Color : {product.color}</span>
              <div>Previous Price: <span className='line-through font-bold'>{product.prevPrice}</span></div>
              <span>Discount Price : {product.price}</span>
            </div>
        </div>
          <button className='bg-orange-600 w-full h-10 px-3 py-2 rounded-md text-white font-semibold cursor-pointer duration-500 hover:bg-orange-700' onClick={() => setAddToCart(addToCart + 1)}>Add To Cart</button>
      </div>
    </div>
  )
}

export default Card
