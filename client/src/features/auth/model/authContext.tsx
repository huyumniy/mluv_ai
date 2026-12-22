import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { getCurrentUser, type User } from "../api/getCurrentUser";
import { getAccessToken } from "./tokenStorage";


type AuthContextType = {
    user: User | null;
};


const AuthContext = createContext<AuthContextType | null>(null);


export function AuthProvider({children}: {
    children: ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        if (!getAccessToken()) {
            return;
        }

        getCurrentUser()
            .then(setUser)
            .catch(console.error);
    }, []);

    return (
        <AuthContext.Provider value={{ user }}>
            {children}
        </AuthContext.Provider>
    );
}


export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}