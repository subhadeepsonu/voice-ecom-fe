import useAuth from "@/hooks/use-auth";
import { loginSchema, type loginInput } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
    const form = useForm<loginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });
    const navigate = useNavigate();

    const { userLogin } = useAuth();

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(() => {
                    userLogin.mutate({
                        email: form.getValues().email,
                        password: form.getValues().password,
                    });
                })}
                className="space-y-6"
            >
                {/* Email */}
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-700">Email</FormLabel>
                            <FormControl>
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-white/50 border-gray-200 focus:border-purple-500 focus:ring-purple-500 rounded-xl transition-all"
                                    {...field}
                                />
                            </FormControl>
                            <FormDescription className="text-gray-500">
                                Use the email you registered with.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Password */}
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-700">Password</FormLabel>
                            <FormControl>
                                <Input
                                    type="password"
                                    placeholder="Enter your password"
                                    className="bg-white/50 border-gray-200 focus:border-purple-500 focus:ring-purple-500 rounded-xl transition-all"
                                    {...field}
                                />
                            </FormControl>
                            <div className="flex justify-end mt-1">
                                <button
                                    type="button"
                                    onClick={() => navigate("/forgot-password")}
                                    className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                                >
                                    Forgot password?
                                </button>
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Submit Button */}
                <Button
                    disabled={userLogin.isPending}
                    type="submit"
                    className="w-full h-12 bg-violet-600 hover:bg-violet-700 text-white text-base font-medium"
                >
                    {userLogin.isPending ? "Logging in..." : "Login"}
                </Button>
            </form>
        </Form>
    );
}
