import { Mail, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import useAuth from '@/hooks/use-auth';

export default function Verify() {


    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token') || 'sample-token-12345';
    const { verifyUser } = useAuth();


    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-md">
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
                            <Button
                                type="button"
                                onClick={() => verifyUser.mutate(token)}
                                className="w-full h-12 bg-violet-600 hover:bg-violet-700 text-white text-base font-medium"

                            >
                                {verifyUser.isPending ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    'Verify Email'
                                )}
                            </Button>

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