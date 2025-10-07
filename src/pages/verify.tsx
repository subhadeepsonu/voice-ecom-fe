import { useState } from 'react';
import { ShoppingBag, Mail, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Verify() {
    const [isVerifying, setIsVerifying] = useState(false);
    const [isVerified, setIsVerified] = useState(false);
    const [error, setError] = useState('');

    // Get token from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token') || 'sample-token-12345';

    const handleVerify = async () => {
        setIsVerifying(true);
        setError('');

        // Simulate API call
        setTimeout(() => {
            console.log('Verifying token:', token);

            // Simulate success
            setIsVerified(true);
            setIsVerifying(false);

            // Redirect after success
            setTimeout(() => {
                alert('Email verified! Redirecting to login...');
            }, 2000);

        }, 1500);
    };

    if (isVerified) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-md">
                    <Card className="border-none shadow-xl">
                        <CardContent className="pt-12 pb-12">
                            <div className="text-center space-y-6">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                                </div>

                                <div className="space-y-2">
                                    <h2 className="text-3xl font-bold text-gray-900">Email Verified!</h2>
                                    <p className="text-gray-600">
                                        Your email has been successfully verified.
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
                {/* Back Button */}
                <button
                    className="mb-8 text-gray-600 hover:text-gray-900 flex items-center space-x-2 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                </button>

                {/* Logo */}
                <div className="flex items-center justify-center mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Verify Email Card */}
                <Card className="border-none shadow-xl">
                    <CardHeader className="text-center space-y-2 pb-8">
                        <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Mail className="w-8 h-8 text-violet-600" />
                        </div>
                        <CardTitle className="text-3xl font-bold">Verify your email</CardTitle>
                        <CardDescription className="text-base">
                            Click the button below to verify your email address and activate your account.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-6">
                            {error && (
                                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                    <p className="text-sm text-red-600 text-center">{error}</p>
                                </div>
                            )}

                            {/* Verify Button */}
                            <Button
                                type="button"
                                onClick={handleVerify}
                                className="w-full h-12 bg-violet-600 hover:bg-violet-700 text-white text-base font-medium"
                                disabled={isVerifying}
                            >
                                {isVerifying ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    'Verify Email'
                                )}
                            </Button>

                            {/* Info Text */}
                            <p className="text-sm text-gray-500 text-center">
                                This link will expire in 24 hours. If you didn't request this verification, you can safely ignore this message.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}