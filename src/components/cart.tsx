import { ShoppingCart, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { CartComponentProps } from '@/types/type';



export default function CartComponent({
    items = [],
}: CartComponentProps) {
    const subtotal = items.reduce(
        (sum, item) => sum + parseFloat(item.productPrice) * item.quantity,
        0
    );
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    const handleClearCart = () => {
        console.log('Clear cart');
    };

    const handleCheckout = () => {
        console.log('Proceed to checkout');
        alert('Proceeding to checkout...');
    };

    if (items.length === 0) {
        return (
            <Card className="max-w-2xl mx-auto">
                <CardContent className="p-12 text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShoppingCart className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Your cart is empty
                    </h3>
                    <p className="text-gray-600">
                        Start adding items to your cart to see them here
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Cart Header */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-2xl">Shopping Cart</CardTitle>
                        <button
                            onClick={handleClearCart}
                            className="text-sm text-red-600 hover:text-red-700 flex items-center space-x-1"
                        >
                            <Trash2 className="w-4 h-4" />
                            <span>Clear Cart</span>
                        </button>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                        {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
                    </p>
                </CardHeader>
            </Card>

            {/* Cart Items */}
            <div className="space-y-3">
                {items.map((item) => (
                    <Card key={item.id} className="overflow-hidden">
                        <CardContent className="p-4">
                            <div className="flex gap-4">
                                {/* Product Image */}
                                <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                                    <img
                                        src={item.productImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
                                        alt={item.productName}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Product Details */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-gray-900 text-base mb-1 line-clamp-2">
                                        {item.productName}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-2">
                                        ${parseFloat(item.productPrice).toFixed(2)} each
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">
                                            Quantity: {item.quantity}
                                        </span>
                                        <span className="text-lg font-bold text-gray-900">
                                            ${(parseFloat(item.productPrice) * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Cart Summary */}
            <Card>
                <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Order Summary
                    </h3>

                    <div className="space-y-3">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span className="font-medium">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Tax (10%)</span>
                            <span className="font-medium">${tax.toFixed(2)}</span>
                        </div>

                        <Separator />

                        <div className="flex justify-between text-lg font-bold text-gray-900">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <Button
                        onClick={handleCheckout}
                        className="w-full mt-6 h-12 bg-violet-600 hover:bg-violet-700 text-white font-medium"
                    >
                        Proceed to Checkout
                    </Button>

                    <p className="text-xs text-gray-500 text-center mt-4">
                        Shipping calculated at checkout
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}