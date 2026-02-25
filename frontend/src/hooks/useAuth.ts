import { useEffect, useState, useCallback } from "react";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
    id: string;
    email: string;
    exp: number;
}

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userEmail, setUserEmail] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            try {
                const decoded = jwtDecode<JwtPayload>(token);
                setIsAuthenticated(true);
                setUserEmail(decoded.email);
            } catch {
                setIsAuthenticated(false);
                setUserEmail(null);
            }
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem("accessToken");
        setIsAuthenticated(false);
        setUserEmail(null);
    }, []);

    return { isAuthenticated, userEmail, logout };
};