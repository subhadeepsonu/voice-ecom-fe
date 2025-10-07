import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { ShoppingBag, Lock, Eye, EyeOff, CheckCircle2, Loader2, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';

interface ResetPasswordFormData {
    password: string;
    confirmPassword: string;
}

export default function ResetPassword() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate()
    // Get token from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token') || 'sample-reset-token-12345';

    const {
        control,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<ResetPasswordFormData>({
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
    });

    const password = watch('password');

    const passwordRequirements = [
        { text: 'At least 6 characters', met: password?.length >= 6 },
        { text: 'Contains a number', met: /\d/.test(password || '') },
        { text: 'Contains a letter', met: /[a-zA-Z]/.test(password || '') },
    ];

    const onSubmit = async (data: ResetPasswordFormData) => {
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            console.log('Password reset with token:', token, 'New password:', data.password);
            setIsSuccess(true);
            setIsLoading(false);

            // Redirect after success
            setTimeout(() => {
                alert('Password reset successful! Redirecting to login...');
            }, 2000);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="flex items-center justify-center mb-8">
                        <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <ShoppingBag className="w-8 h-8 text-white" />
                        </div>
                    </div>

                    <Card className="border-none shadow-xl">
                        <CardContent className="pt-12 pb-12">
                            <div className="text-center space-y-6">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                                </div>

                                <div className="space-y-2">
                                    <h2 className="text-3xl font-bold text-gray-900">Password Reset!</h2>
                                    <p className="text-gray-600">
                                        Your password has been successfully reset. You can now login with your new password.
                                    </p>
                                </div>

                                <Button
                                    className="w-full h-12 bg-violet-600 hover:bg-violet-700 text-white text-base font-medium"
                                >
                                    Continue to Login
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="flex items-center justify-center mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Reset Password Card */}
                <Card className="border-none shadow-xl">
                    <CardHeader className="text-center space-y-2 pb-8">
                        <CardTitle className="text-3xl font-bold">Set new password</CardTitle>
                        <CardDescription className="text-base">
                            Your new password must be different from previously used passwords
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-6">
                            {/* New Password Field */}
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-sm font-medium">
                                    New Password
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
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        Resetting Password...
                                    </>
                                ) : (
                                    'Reset Password'
                                )}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer Text */}
                <p className="text-center text-sm text-gray-500 mt-8">
                    Remember your password?{' '}
                    <button
                        onClick={() => navigate("/login")}
                        type="button"
                        className="text-violet-600 hover:text-violet-700 font-medium"
                    >
                        Back to login
                    </button>
                </p>
            </div>
        </div>
    );
}