import { CartItem, Order } from "../types";

interface CheckoutData {
    fullName:string;
    email:string;
    address:string;
    city:string;
    zipCode:string;
    paymentMock: string; // Mock payment info
}

export const placeOrder = (
    checkoutData: CheckoutData,
    cartItems: CartItem[],
    totalAmount: number
): Promise<Order> => {
    return new Promise((resolve,reject)=>{
        if(!checkoutData.fullName || !checkoutData.address || !checkoutData.paymentMock){
            return reject(new Error('Missing required checkout information.'));
        }

        setTimeout(()=>{
            const mockOrder: Order ={
                id: `ORD-${Date.now()}`,
                userId: 'user-123',
                items: cartItems,
                totalAmount: totalAmount,
                status: 'Processing',
                createdAt: new Date().toISOString(),
            }


            resolve(mockOrder);
        },2000)
    })
}