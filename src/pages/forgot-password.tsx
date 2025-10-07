import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { ShoppingBag, Mail, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ForgotPasswordFormData {
    email: string;
}

export default function ForgotPassword() {
    const [isLoading, setIsLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<ForgotPasswordFormData>({
        defaultValues: {
            email: '',
        },
    });

    const emailValue = watch('email');

    const onSubmit = async (data: ForgotPasswordFormData) => {
        setIsLoading(true);

        setTimeout(() => {
            console.log('Password reset requested for:', data.email);
            setEmailSent(true);
            setIsLoading(false);
        }, 1500);
    };

    if (emailSent) {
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
                                    <h2 className="text-3xl font-bold text-gray-900">Check your email</h2>
                                    <p className="text-gray-600">
                                        We've sent password reset instructions to<br />
                                        <span className="font-medium text-gray-900">{emailValue}</span>
                                    </p>
                                </div>

                                <div className="bg-violet-50 border border-violet-200 rounded-lg p-4">
                                    <p className="text-sm text-violet-700">
                                        The link will expire in 1 hour. If you don't see the email, check your spam folder.
                                    </p>
                                </div>

                                <Button
                                    className="w-full h-12 bg-violet-600 hover:bg-violet-700 text-white text-base font-medium"
                                    onClick={() => window.history.back()}
                                >
                                    Back to Login
                                </Button>

                                <button
                                    type="button"
                                    onClick={() => setEmailSent(false)}
                                    className="text-sm text-gray-600 hover:text-gray-900"
                                >
                                    Didn't receive the email? Try again
                                </button>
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
                {/* Back Button */}
                <button
                    className="mb-8 text-gray-600 hover:text-gray-900 flex items-center space-x-2 transition-colors"
                    onClick={() => window.history.back()}
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to login</span>
                </button>

                {/* Logo */}
                <div className="flex items-center justify-center mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Forgot Password Card */}
                <Card className="border-none shadow-xl">
                    <CardHeader className="text-center space-y-2 pb-8">
                        <CardTitle className="text-3xl font-bold">Forgot password?</CardTitle>
                        <CardDescription className="text-base">
                            No worries, we'll send you reset instructions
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
                                        Sending...
                                    </>
                                ) : (
                                    'Send Reset Link'
                                )}
                            </Button>

                            {/* Back to Login Link */}
                            <div className="text-center">
                                <button
                                    type="button"
                                    onClick={() => window.history.back()}
                                    className="text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center space-x-1"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    <span>Back to login</span>
                                </button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}