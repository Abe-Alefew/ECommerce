import { LogIn, MenuIcon, Moon, MoonIcon, Search, SearchIcon, ShoppingBagIcon, ShoppingCart } from 'lucide-react'
import React, { useState } from 'react'
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';



function NavBar() {

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { theme, toggleTheme}= useTheme();
    const {cart} = useCart();
    const {isAuthenticated, user, logout} = useUser();

    // total items in the cart( for the badge)
    const cartItemCount = cart.reduce((total,item) => total + item.quantity, 0);
    
  return (
    <>
    <header className=' bg-white/95 backdrop-blur-md shadow-lg sticky top-0  border-b border-gray-200 dark:bg-gray-700 dark:text-white'>
        <div className='flex justify-baseline items-center max-w-7xl mx-auto px-8'>
            <button className='logo text-4xl bg-red-400 p-2 shadow-2xl rounded-2xl m-4'>
            <ShoppingBagIcon className='logo text-blue-300'/>
        </button>
        
        <ul className='flex justify-between items-center gap-4 mr-5'>
            <li>Home</li>
            <li>Products</li>
            <li>Categories</li>
            <li>About</li>
            <li>Contact</li>
        </ul>

        <div className='border flex justify-baseline gap-2 p-2 bg-gray-200 border-gray-400 text-gray-400 rounded-xl w-xl'>
            <SearchIcon color='gray'/>
            <h1>Search Products...</h1>
        </div> {/* Change this to search input*/}

        
        <button className='text-gray-600 ml-4 mr-4 hover:cursor-pointer active:text-white' onClick={toggleTheme} > <MoonIcon/></button>
        <button className='text-gray-600'><ShoppingCart/></button>

        <button className='border-2 border-blue-500 rounded-xl p-2 ml-2'> Log In </button>
        <button className='text-gray-600'  onClick={()=> setIsMobileMenuOpen(!isMobileMenuOpen)}><MenuIcon/></button>

        </div>
        

        
    </header>
    
    </>
  )
}

export default NavBar