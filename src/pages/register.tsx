import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { ShoppingBag, Mail, Lock, ArrowLeft, Eye, EyeOff, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';

interface SignUpFormData {
    email: string;
    password: string;
    confirmPassword: string;
}

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        control,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<SignUpFormData>({
        defaultValues: {
            email: '',
            password: '',
            confirmPassword: '',
        },
    });

    const password = watch('password');

    const onSubmit = async (data: SignUpFormData) => {
        setIsLoading(true);

        setTimeout(() => {
            console.log('Sign Up:', { email: data.email, password: data.password });
            alert(`Account created!\nEmail: ${data.email}`);
            setIsLoading(false);
        }, 1000);
    };

    const passwordRequirements = [
        { text: 'At least 6 characters', met: password?.length >= 6 },
        { text: 'Contains a number', met: /\d/.test(password || '') },
        { text: 'Contains a letter', met: /[a-zA-Z]/.test(password || '') },
    ];
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-md">
                {/* Back to Home */}
                <button
                    onClick={() => navigate("/")}
                    className="mb-8 text-gray-600 hover:text-gray-900 flex items-center space-x-2 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to home</span>
                </button>

                {/* Logo */}
                <div className="flex items-center justify-center mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Sign Up Card */}
                <Card className="border-none shadow-xl">
                    <CardHeader className="text-center space-y-2 pb-8">
                        <CardTitle className="text-3xl font-bold">Create account</CardTitle>
                        <CardDescription className="text-base">
                            Start your AI shopping experience today
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-6">
                            {/* Email Field */}
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium">
                                    Email
                                </Label>
                                <Controller
                                    name="email"
                                    control={control}
                                    rules={{
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: 'Invalid email address',
                                        },
                                    }}
                                    render={({ field }) => (
                                        <>
                                            <div className="relative">
                                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="you@example.com"
                                                    className={`pl-10 h-12 text-base ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                                    {...field}
                                                />
                                            </div>
                                            {errors.email && (
                                                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                                            )}
                                        </>
                                    )}
                                />
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-sm font-medium">
                                    Password
                                </Label>
                                <Controller
                                    name="password"
                                    control={control}
                                    rules={{
                                        required: 'Password is required',
                                        minLength: {
                                            value: 6,
                                            message: 'Password must be at least 6 characters',
                                        },
                                    }}
                                    render={({ field }) => (
                                        <>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                                <Input
                                                    id="password"
                                                    type={showPassword ? 'text' : 'password'}
                                                    placeholder="••••••••"
                                                    className={`pl-10 pr-10 h-12 text-base ${errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                                    {...field}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                    {showPassword ? (
                                                        <EyeOff className="w-5 h-5" />
                                                    ) : (
                                                        <Eye className="w-5 h-5" />
                                                    )}
                                                </button>
                                            </div>
                                            {errors.password && (
                                                <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
                                            )}
                                        </>
                                    )}
                                />

                                {/* Password Requirements */}
                                {password && (
                                    <div className="space-y-2 mt-3">
                                        {passwordRequirements.map((req, index) => (
                                            <div key={index} className="flex items-center space-x-2">
                                                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${req.met ? 'bg-green-500' : 'bg-gray-300'}`}>
                                                    {req.met && <Check className="w-3 h-3 text-white" />}
                                                </div>
                                                <span className={`text-sm ${req.met ? 'text-green-600' : 'text-gray-500'}`}>
                                                    {req.text}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Confirm Password Field */}
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword" className="text-sm font-medium">
                                    Confirm Password
                                </Label>
                                <Controller
                                    name="confirmPassword"
                                    control={control}
                                    rules={{
                                        required: 'Please confirm your password',
                                        validate: (value) => value === password || 'Passwords do not match',
                                    }}
                                    render={({ field }) => (
                                        <>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                                <Input
                                                    id="confirmPassword"
                                                    type={showConfirmPassword ? 'text' : 'password'}
                                                    placeholder="••••••••"
                                                    className={`pl-10 pr-10 h-12 text-base ${errors.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                                    {...field}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                    {showConfirmPassword ? (
                                                        <EyeOff className="w-5 h-5" />
                                                    ) : (
                                                        <Eye className="w-5 h-5" />
                                                    )}
                                                </button>
                                            </div>
                                            {errors.confirmPassword && (
                                                <p className="text-sm text-red-500 mt-1">{errors.confirmPassword.message}</p>
                                            )}
                                        </>
                                    )}
                                />
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="button"
                                onClick={handleSubmit(onSubmit)}
                                className="w-full h-12 bg-violet-600 hover:bg-violet-700 text-white text-base font-medium"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Creating account...' : 'Create account'}
                            </Button>

                            {/* Divider */}
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-gray-200" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white px-2 text-gray-500">Or</span>
                                </div>
                            </div>

                            {/* Sign In Link */}
                            <div className="text-center">
                                <p className="text-sm text-gray-600">
                                    Already have an account?{' '}
                                    <button
                                        onClick={() => navigate("/login")}
                                        type="button"
                                        className="text-violet-600 hover:text-violet-700 font-medium"
                                    >
                                        Sign in
                                    </button>
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer Text */}
                <p className="text-center text-sm text-gray-500 mt-8">
                    By signing up, you agree to our Terms of Service and Privacy Policy
                </p>
            </div>
        </div>
    );
}