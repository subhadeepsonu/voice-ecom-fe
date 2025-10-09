import api from "@/lib/axios";
import { useUserStore } from "@/store/user-store";
import type { loginInput, registerInput } from "@/types/user";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function useAuth() {
    const navigate = useNavigate()
    const { setTrigger } = useUserStore()
    const userLogin = useMutation({
        mutationFn: async (data: loginInput) => {
            const resp = await api.post('/api/login', data)
            return resp.data
        },
        onSuccess: (data) => {
            localStorage.setItem('token', data.token)
            setTrigger()
            navigate('/chat')
            toast.success('Login successful')
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.error || 'Something went wrong')
        }
    })
    const userRegister = useMutation({
        mutationFn: async (data: registerInput) => {
            const resp = await api.post('/api/register', data)
            return resp.data
        },
        onSuccess: () => {
            navigate('/login')
            toast.success("Verification email sent. Please check your inbox.")
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.error || 'Something went wrong')
        }
    })

    const forgotPassword = useMutation({
        mutationFn: async (data: { email: string }) => {
            const resp = await api.post('/api/forgot-password', data)
            return resp.data
        },
        onSuccess: () => {
            navigate('/login')
            toast.success("Password reset email sent. Please check your inbox.")
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.error || 'Something went wrong')
        }
    })

    const resetPassword = useMutation({
        mutationFn: async (data: { password: string, token: string }) => {
            const resp = await api.post('/api/reset-password', data)
            return resp.data
        },
        onSuccess: () => {
            navigate('/login')
            toast.success("Password reset successful. Please login.")
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.error || 'Something went wrong')
        }
    })
    const verifyUser = useMutation({
        mutationFn: async (token: string) => {
            const resp = await api.post('/api/verify-user', { token })
            return resp.data
        },
        onSuccess: () => {
            navigate('/login')
            toast.success("User verified successfully. Please login.")
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.error || 'Something went wrong')
        }
    })
    return { userLogin, userRegister, forgotPassword, resetPassword, verifyUser }
}