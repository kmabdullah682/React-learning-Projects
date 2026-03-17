import React, { createContext, useCallback, useState } from 'react'
import watchData from '../data/data';


export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState(200);
  const [searchContent, setSearchContent] = useState("")
  const [addToCart, setAddToCart] = useState(0);
  const [sorts, setSorts] = useState("low-high");
  const [sideBarOpened, setSideBarOpened] = useState(false)


  
  const filteredData = useCallback(() => {

    let result = watchData;

    if (searchContent) {
      result = result.filter((product) => 
        product.title.toLowerCase().includes(searchContent.toLowerCase())
      );
    }

    if (selectedCategory && selectedCategory !== "All") {
      result = result.filter((product) => product.category === selectedCategory)
    }

    if (selectedPrice) {
      result = result.filter((product) => product.price <= selectedPrice)
    }

    if (sorts === "low-high") {
      result = result.sort((a , b) => a.price - b.price)
    } else if (sorts === "high-low") {
      result = result.sort((a , b) => b.price - a.price)
    }


    return result

  } , [searchContent , selectedCategory , selectedPrice , sorts])


  return (
    <ShopContext.Provider value={{ selectedCategory , setSelectedCategory , selectedPrice , setSelectedPrice , searchContent , setSearchContent , addToCart , setAddToCart , sorts , setSorts , allProducts : filteredData() , sideBarOpened , setSideBarOpened}}>
      { children }
    </ShopContext.Provider>
  )
}

export default ShopContextProvider

