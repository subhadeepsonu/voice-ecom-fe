import { Minus, Plus, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { CartItem } from '@/types/type';


export default function CartItemCard({
    id,
    productName,
    productPrice,
    productImage,
    quantity,
}: CartItem) {
    const total = (parseFloat(productPrice) * quantity).toFixed(2);

    const handleDecrease = () => {
        console.log('Decrease quantity:', id);
    };

    const handleIncrease = () => {
        console.log('Increase quantity:', id);
    };

    const handleRemove = () => {
        console.log('Remove item:', id);
    };

    return (
        <Card className="overflow-hidden border shadow-sm">
            <CardContent className="p-4">
                <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                        <img
                            src={productImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
                            alt={productName}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-gray-900 text-base line-clamp-2 pr-2">
                                {productName}
                            </h3>
                            <button
                                onClick={handleRemove}
                                className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <p className="text-sm text-gray-600 mb-3">
                            ${parseFloat(productPrice).toFixed(2)} each
                        </p>

                        <div className="flex items-center justify-between">
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-2">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={handleDecrease}
                                    disabled={quantity <= 1}
                                    className="h-8 w-8 p-0"
                                >
                                    <Minus className="w-4 h-4" />
                                </Button>
                                <span className="text-sm font-medium w-8 text-center">
                                    {quantity}
                                </span>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={handleIncrease}
                                    className="h-8 w-8 p-0"
                                >
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>

                            {/* Total Price */}
                            <span className="text-lg font-bold text-gray-900">
                                ${total}
                            </span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}