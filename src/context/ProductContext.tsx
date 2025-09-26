import React, { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Product } from "../types";
import { fetchAllProducts, fetchAllCategories } from "../services/api";

// Context Type
interface ProductContextType {
    products: Product[];
    categories: string[];
    isLoading: boolean;
    error: string | null;
    selectedCategory: string | null;
    filterByCategory: (category:string|null) => void;
    refetchProducts: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType| undefined>(undefined);

export const ProductProvider: React.FC<{children:ReactNode}> = ({children})=> {
    const[products,setProducts] = useState<Product[]>([]);
    const[categories,setCategories] = useState<string[]>([]);
    const[isLoading,setIsLoading] = useState<boolean>(true);
    const[error,setError] = useState<string|null>(null);
    const [allProductsCache, setAllProductsCache] = useState<Product[]>([]);
    const [selectedCategory,setSelectedCategory]= useState<string|null>(null);

    // Core Data fetchig function 
    const fetchProductsData = async () => {
    setIsLoading(true);
    setError(null);
    try{
        const [productsData, categoriesData] = await Promise.all([fetchAllProducts(), fetchAllCategories()]);

        setAllProductsCache(productsData);
        setProducts(productsData);

        setCategories(categoriesData);
    }catch(err: any){
        setError(err.message || "An unknown error occured while fetching products.")
    }finally{
        setIsLoading(false);
    }
};


    useEffect(()=>{
        fetchProductsData();
    },[])


    const filterByCategory =(category: string | null) => {
        setSelectedCategory(category);
        if(!category){
            setProducts(allProductsCache);
        }else{
            const filtered = allProductsCache.filter(product => product.category === category);
            setProducts(filtered);
        }
    }

    const refetchProducts = fetchProductsData;
    const value = {products, categories, isLoading, error,selectedCategory,filterByCategory,refetchProducts};
    return (
        <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
    );
}

export const useProducts = ()=> {
    const context = useContext(ProductContext);
    if(context === undefined){
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
}
