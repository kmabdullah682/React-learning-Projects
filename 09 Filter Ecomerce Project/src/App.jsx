import React from 'react'
import Sidebar from './components/Sidebar'
import ShopContextProvider from './context/ShopContextProvider'
import SearchBar from './components/SearchBar'
import Products from './components/Products'

const App = () => {
  return (
    <ShopContextProvider>
      <main className='grid grid-cols-1 md:grid-cols-[300px_1fr] bg-white h-screen w-full text-black'>
        <Sidebar />
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <SearchBar />
          <Products />
        </div>
      </main>
    </ShopContextProvider>
  )
}

export default App
