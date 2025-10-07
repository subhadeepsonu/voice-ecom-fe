import { ShoppingBag, Sparkles, MessageSquare, Zap, Shield, ArrowRight } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';


export default function Landing() {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <ShoppingBag className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-semibold text-gray-900">AI Shop</span>
                    </div>
                    <div className="flex space-x-3">
                        <Button
                            onClick={() => navigate("/login")}
                            variant="ghost"
                            className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        >
                            Sign In
                        </Button>
                        <Button
                            onClick={() => navigate("/register")}
                            className="bg-violet-600 hover:bg-violet-700 text-white"
                        >
                            Get Started
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="pt-32 pb-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center space-x-2 bg-violet-50 rounded-full px-4 py-2 mb-6">
                        <Sparkles className="w-4 h-4 text-violet-600" />
                        <span className="text-sm font-medium text-violet-600">AI-Powered Shopping</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        Shop Smarter with
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">
                            Conversational AI
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                        Just tell us what you need. Our AI assistant understands your preferences, finds the perfect products, and handles your orders—all through natural conversation.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
                        <Button
                            onClick={() => navigate("/login")}
                            size="lg"
                            className="bg-violet-600 hover:bg-violet-700 text-white text-lg px-8 py-6"
                        >
                            Start Shopping
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 py-6 border-gray-300 hover:bg-gray-50"
                        >
                            Watch Demo
                        </Button>
                    </div>

                    {/* Demo Chat Preview */}
                    <div className="bg-gray-50 rounded-2xl p-8 mb-20 max-w-2xl mx-auto">
                        <div className="space-y-4">
                            <div className="flex justify-end">
                                <div className="bg-violet-600 text-white rounded-2xl rounded-tr-sm px-5 py-3 max-w-xs">
                                    I need a laptop for video editing under $1500
                                </div>
                            </div>
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-5 py-3 max-w-xs">
                                    I found 3 great options for you! The MacBook Pro M2 is perfect for video editing...
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="border-none shadow-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-4">
                                    <MessageSquare className="w-6 h-6 text-violet-600" />
                                </div>
                                <CardTitle className="text-left text-xl">Natural Language</CardTitle>
                                <CardDescription className="text-left text-base">
                                    Search and shop using everyday language. No more complex filters or endless catalogs to browse.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-none shadow-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                                    <Zap className="w-6 h-6 text-purple-600" />
                                </div>
                                <CardTitle className="text-left text-xl">Smart Matching</CardTitle>
                                <CardDescription className="text-left text-base">
                                    Powered by semantic search that understands what you mean, not just what you type.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-none shadow-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                                    <Shield className="w-6 h-6 text-indigo-600" />
                                </div>
                                <CardTitle className="text-left text-xl">Secure & Fast</CardTitle>
                                <CardDescription className="text-left text-base">
                                    Built with Node.js and PostgreSQL for reliable, secure transactions every time.
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="bg-gray-50 py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                        How It Works
                    </h2>
                    <p className="text-center text-gray-600 mb-16 text-lg">
                        Shopping made simple in three easy steps
                    </p>

                    <div className="space-y-8">
                        <div className="flex gap-6 items-start">
                            <div className="w-12 h-12 bg-violet-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                                1
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Tell Us What You Need</h3>
                                <p className="text-gray-600">
                                    Describe what you're looking for in plain English. Our AI understands context, preferences, and requirements.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="w-12 h-12 bg-violet-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                                2
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Get Smart Recommendations</h3>
                                <p className="text-gray-600">
                                    Our AI agent searches through products using semantic matching to find exactly what fits your needs.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="w-12 h-12 bg-violet-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                                3
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Complete Your Order</h3>
                                <p className="text-gray-600">
                                    Add items to cart and checkout—all through conversation. Fast, secure, and effortless.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        Ready to Transform Your Shopping?
                    </h2>
                    <p className="text-xl text-gray-600 mb-10">
                        Join thousands of shoppers who've discovered a smarter way to buy online.
                    </p>
                    <Button
                        onClick={() => navigate("/register")}
                        size="lg"
                        className="bg-violet-600 hover:bg-violet-700 text-white text-lg px-10 py-6"
                    >
                        Get Started Free
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-gray-200 py-8 px-6">
                <div className="max-w-6xl mx-auto text-center text-gray-600">
                    <p>&copy; 2025 AI Shop. Powered by OpenAI Agents.</p>
                </div>
            </footer>
        </div>
    );
}