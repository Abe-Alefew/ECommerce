import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useGlobalState } from "../context/GlobalStateContext";
import { placeOrder } from "../services/orderService";
import { FormError } from "../types";


interface FormState {
    fullName: string;
    email: string;
    address: string;
    city:string;
    zipCode: string;
    paymentMock: string;
}

const initialFormState: FormState = {
    fullName:'',
    email:'',
    address:'',
    city:'',
    zipCode:'',
    paymentMock:'',
}

export const useCheckoutForm = (onSuccess: (orderId: string)=> void)=>{
    const [formData, setFormData] = useState<FormState>(initialFormState);
    const [errors,setErrors] = useState<FormError>({});

    const {cart,getTotalPrice, clearCart} = useCart();
    const {setLoading, setGlobalError} = useGlobalState();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}))
    }

    const validate = (): boolean => {
        const newErrors: FormError = {};
        if (!formData.fullName) newErrors.fullName = 'Full name is required.';
    if (!formData.address) newErrors.address = 'Address is required.';
    if (!formData.city) newErrors.city = 'City is required.';
    if (!formData.paymentMock) newErrors.paymentMock = 'Mock payment info is required.';
    if (cart.length === 0) {
      setGlobalError('Your cart is empty. Cannot checkout.');
      return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    setGlobalError(null);

    try {
      // 1. Get cart items and total
      const total = getTotalPrice();

      // 2. Call the mock order service
      const order = await placeOrder(formData, cart, total);

      // 3. Success Actions
      clearCart(); // Clear cart state and local storage
      setFormData(initialFormState); // Reset form
      onSuccess(order.id); // Trigger navigation to the success page

    } catch (err: unknown) {
      // 4. Error Handling
      if (err instanceof Error) {
        setGlobalError(err.message || 'Order failed. Please check your details.');
      } else {
        setGlobalError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false); // Hide global loading spinner
    }}

    return {
        formData, errors, handleChange, handleSubmit, totalPrice: getTotalPrice(),
    }
}

