import React, {useContext, createContext, type ReactNode, useEffect} from "react";
import type { User } from "../types";



interface UserContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => void;
    logout: () => void;
}

const UserContext = createContext<UserContextType| undefined>(undefined);


// Mock user until backend 
const MOCK_USER: User = {
    id: 'user-123',
    username: 'demo_user',
    email: 'test@gmail.com'
};

export const UserProvider: React.FC<{children: ReactNode}> =( {children})=> {

    const [user,setUser] = useState<User | null>(null);

    useEffect(()=>{
        if(typeof window !== 'undefined'){
            const storedUser = localStorage.getItem('user');
            if(storedUser){
                setUser(JSON.parse(storedUser)); // simulating auto-login if the user is found
            }
        }
    },[]);

    useEffect(()=>{
        if(user){
            localStorage.setItem('user', JSON.stringify(user));
        }else{
            localStorage.removeItem('user');
        }
    },[user])


    // LogIn/Logout Mocked in

    const login = (email:string, password:string)=>{
        if(email && password){
            setUser(MOCK_USER);
            console.log("Mock Login successful for:", email);
        }
    }

    const logout= ()=>{
        setUser(null);
        console.log('Logout Successful');
    };

    const isAuthenticated = !!user;

    const value = {user, isAuthenticated,login,logout};

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
};



export const useUser = () =>{
    const context  = useContext(UserContext);
    if(context === undefined){
        throw new Error('useUser must be used within a User Provider');
    }
    return context;
}

