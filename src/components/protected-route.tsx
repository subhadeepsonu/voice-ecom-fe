import { useUserStore } from "@/store/user-store";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { loading, isAuthenticated } = useUserStore();
    const navigate = useNavigate();
    const location = useLocation();
    const authRoutes = ['/login', '/register', '/verify', '/forgot-password', '/reset-password'];
    const publicRoutes = ['/'];

    useEffect(() => {
        if (!loading) {
            if (!isAuthenticated && !authRoutes.includes(location.pathname) && !publicRoutes.includes(location.pathname)) {
                navigate('/login');
            } else if (isAuthenticated && authRoutes.includes(location.pathname)) {
                navigate('/chat');
            }
        }
    }, [loading, isAuthenticated, location]);
    if (loading) {
        return <div>Loading...</div>;
    }
    return (<>
        {children}
    </>);
}