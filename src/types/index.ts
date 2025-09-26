// Product Types

export interface Product {
    id:number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
}

// Cart Types

export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}


// User Types

export interface User{
    id:string;
    username: string;
    email: string;
    // token?: string;
}

//Order types

export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    totalAmount: number;
    status: 'Pending' | 'Processing' | 'Shipping' | 'Delivered';
    createdAt: string;
}

export type FormError = {
    [key:string]: string | undefined;
};