import React, {createContext, useState,  useEffect, useContext} from 'react';
import type { ReactNode } from 'react';
import type  {CartItem}  from '../types';
// type



interface CartContextType {
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>)=> void;
    removeFromCart: (id:string) => void;
    updateQuantity: (id:string, quantity:number)=> void;
    getTotalPrice: ()=> number;
}

// creating context

const CartContext = createContext<CartContextType| undefined>(undefined);

export const CartProvider: React.FC<{children:ReactNode}> = ({children})=> {
    const [cart, setCart] = useState<CartItem[]>(()=> {
        if(typeof window !== 'undefined'){
            const storedCart = localStorage.getItem('cart');
            return storedCart ? JSON.parse(storedCart): [];
        }
        return [];
    })


    useEffect(()=>{
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);


    // Add Products

    const addToCart = (item:  Omit<CartItem,'quantity'>)=> {
        setCart(currentCart => {
            const existingItem = currentCart.find(cartItem => cartItem.id === item.id);
            if(existingItem){
                return currentCart.map(cartItem => cartItem.id === item.id ? {...cartItem, quantity: cartItem.quantity + 1}: cartItem)
            }else{
                return [...currentCart, {...item, quantity: 1}];
            }
        })
    }

    // Remove Products

    const removeFromCart = (id:string)=> {
        setCart(currentCart => currentCart.filter(item => item.id !== id));
    }

    const updateQuantity = (id:string, quantity:number)=>{
        setCart(currentCart => currentCart.map(item => (item.id === id ? {...item, quantity}: item)))
    }

    const getTotalPrice = ()=>{
        return cart.reduce((total,item)=>  total + item.price * item.quantity, 0);
    }


    const value = {cart,addToCart,removeFromCart,updateQuantity,getTotalPrice,}

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>

}


export const useCart = ()=>{
    const context = useContext(CartContext);
    if(context === undefined){
        throw new Error('useCart must be used within a CartProvider');

    }
    return context;
}
