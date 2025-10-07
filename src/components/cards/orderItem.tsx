import { Card, CardContent } from '@/components/ui/card';
import type { OrderItem } from '@/types/type';



export default function OrderItemCard({
    productName,
    productPrice,
    productImage,
    quantity,
}: OrderItem) {
    const total = (parseFloat(productPrice) * quantity).toFixed(2);

    return (
        <Card className="overflow-hidden border shadow-sm">
            <CardContent className="p-4">
                <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                        <img
                            src={productImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
                            alt={productName}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-base mb-1 line-clamp-2">
                            {productName}
                        </h3>

                        <div className="flex items-center justify-between mt-2">
                            <div className="text-sm text-gray-600">
                                <span>Qty: {quantity}</span>
                                <span className="mx-2">×</span>
                                <span>${parseFloat(productPrice).toFixed(2)}</span>
                            </div>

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