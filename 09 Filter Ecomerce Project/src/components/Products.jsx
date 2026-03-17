import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContextProvider'
import Card from './Card';

const Products = () => {

    const { allProducts , sideBarOpened } = useContext(ShopContext);

  return (
    <section className={`p-10 grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 gap-10 ${sideBarOpened ? "pointer-events-none" : ""} h-screen overflow-auto`}> 
        {allProducts.map((product) => (
            <Card product={product}/>
        ))}
    </section>
  )
}

export default Products
