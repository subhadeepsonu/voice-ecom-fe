import type { MessageProps } from "@/types/type"
import { create } from "zustand"
interface messages {
    loading: boolean
    messages: MessageProps[]
    setBoolean: (data: boolean) => void
    setMessage: (data: MessageProps) => void
}
export const useMessages = create<messages>((set) => ({
    messages: [],
    loading: false,
    setMessage: (data) =>
        set((state) => ({
            messages: [...state.messages, data]
        })),
    setBoolean: (data) => {
        set({ loading: data })
    }
}))




