import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Product from './pages/Product'

function App() {
  return (
    <>
    <main className='min-h-screen'>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product' element={<Product/>}/>
        

       </Routes>
    </main>
    </>
  )
}

export default App