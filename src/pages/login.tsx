import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import LoginForm from '@/components/forms/login-form';


export default function Login() {

    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-md">
                <button
                    onClick={() => navigate("/")}
                    className="mb-8 text-gray-600 hover:text-gray-900 flex items-center space-x-2 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to home</span>
                </button>

                {/* Logo */}
                <div className="flex items-center justify-center mb-8">
                    <div onClick={() => navigate("/")} className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Login Card */}
                <Card className="border-none shadow-xl">
                    <CardHeader className="text-center space-y-2 pb-8">
                        <CardTitle className="text-3xl font-bold">Welcome back</CardTitle>
                        <CardDescription className="text-base">
                            Sign in to continue shopping with AI
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-6">
                            <LoginForm />

                            {/* Divider */}
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-gray-200" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white px-2 text-gray-500">Or</span>
                                </div>
                            </div>

                            {/* Sign Up Link */}
                            <div className="text-center">
                                <p className="text-sm text-gray-600">
                                    Don't have an account?{' '}
                                    <button
                                        onClick={() => navigate("/register")}
                                        type="button"
                                        className="text-violet-600 hover:text-violet-700 font-medium"
                                    >
                                        Sign up
                                    </button>
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer Text */}
                <p className="text-center text-sm text-gray-500 mt-8">
                    By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
            </div>
        </div>
    );
}