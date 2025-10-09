import api from "@/lib/axios";
import { useUserStore } from "@/store/user-store";
import { useEffect } from "react";

export default function SetUserStatus({ children }: { children: React.ReactNode }) {
    const { loading, trigger, setIsAuthenticated, setLoading } = useUserStore();
    useEffect(() => {
        async function fetchUser() {
            setLoading(true);
            try {
                const resp = await api.get("/api/verify-token");
                if (resp.status === 200) {
                    setIsAuthenticated(true);
                } else {
                    localStorage.removeItem("token");
                    setIsAuthenticated(false);
                }
            } catch (error) {
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, [setIsAuthenticated, setLoading, trigger]);
    if (loading) {
        return <div className="flex items-center justify-center h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>;
    }
    return (<>
        {children}
    </>);
}