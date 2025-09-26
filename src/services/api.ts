import axios,{AxiosInstance} from "axios";
import { Product } from "../types";

const BASE_URL = 'https://fakestoreapi.com';

const api: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'appilcation/json',
    },
});

// Fetch all products

// Endpoint: GET /products

 export const fetchAllProducts = async ():Promise<Product[]> => {
    try{
        const res = await api.get<Product[]>('/products');
        return res.data;
    }catch(err){
        console.error('Error fecthing all products: ', axios.isAxiosError(err) ? err.message : err);
        throw new Error('Failed to load products. Please try again');
    }
 }

 // Fetch a single product Endpoint: GET /products/:id

 export const fetchProductById = async (id:string | number): Promise<Product[]> =>{
    try{
        const res = await api.get<Product>(`/products/${id}`);
        return res.data;
    }catch(err){
        console.error(`Error fetching product ${id}: `, axios.isAxiosError(err)? err.message : err);
        throw new Error(`Failed to load product details for ID: ${id}`)
    }
 }

 // Fetch  products by category Endpoint: GET /products/category/:category

 export const fetchProductByCategory = async (category:string): Promise<Product[]> =>{
    try{
        const res = await api.get<Product[]>(`/products/category/${category}`);
        return res.data;
    }catch(err){
        console.error(`Error fetching product ${category}: `, axios.isAxiosError(err)? err.message : err);
        throw new Error(`Failed to load product details for Category: ${category}`)
    }
 }



 // Fetch all available categories Endpoint: GET /products/categories

 export const fetchAllCategories = async (): Promise<string[]> =>{
    try{
        const res = await api.get<string[]>('/products/categories');
        return res.data;
    }catch(err){
        console.error("Error fetching categories: ", axios.isAxiosError(err)? err.message: err);
        throw new Error('Failed to load product categories. ');
    }
 }