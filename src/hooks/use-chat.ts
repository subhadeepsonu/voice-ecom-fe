import api from "@/lib/axios";
import { useMessages } from "@/store/message-store";
import { useMutation } from "@tanstack/react-query";

export default function useChat() {
    const { setMessage, setBoolean } = useMessages()
    const message = useMutation({
        mutationFn: async (msg: string) => {
            setMessage({
                cart: [],
                message: msg,
                messageType: "Text",
                userType: "user",
                orders: [],
                products: []
            })
            setBoolean(true)
            const resp = await api.post("/api/message", {
                msg
            })
            return resp.data
        }, onSuccess: (data) => {
            setMessage({
                ...data.message,
                userType: "AI"
            })
        }, onSettled: () => {
            setBoolean(false)
        }
    })
    return {
        message
    }
}