import type { MessageProps } from "@/types/type";
import ProductCard from "./cards/product";
import OrderItemCard from "./cards/orderItem";
import CartItemCard from "./cards/cartItem";
import { ShoppingBag, Package, ShoppingCart, User, Bot } from "lucide-react";
import { useEffect } from "react";

export default function MessageCard({ cart, orders, products, messageType, message, userType }: MessageProps) {
    useEffect(() => {
        console.log(products)
    }, [])

    if (userType === "user") {
        return (
            <div className="flex gap-3 flex-row-reverse">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 max-w-2xl flex flex-col items-end">
                    <div className="rounded-2xl rounded-tr-sm px-4 py-3 bg-gradient-to-br from-violet-600 to-purple-600 text-white shadow-sm">
                        <p className="text-sm whitespace-pre-wrap">{message}</p>
                    </div>
                </div>
            </div>
        );
    }

    // AI messages - can have text + data
    return (
        <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">
                <Bot className="w-5 h-5 text-violet-600" />
            </div>
            <div className="flex-1 max-w-2xl">
                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-sm p-4 space-y-4">
                    {/* Message Text - Always displayed */}
                    {message && (
                        <div className="text-sm text-gray-800 whitespace-pre-wrap">
                            {message}
                        </div>
                    )}

                    {/* Product Display */}
                    {messageType === "Product" && products.length > 0 && (
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm font-medium text-violet-700">
                                <ShoppingBag className="w-4 h-4" />
                                <span>Products ({products.length})</span>
                            </div>
                            <div className="grid grid-cols-1  sm:grid-cols-2 gap-4">
                                {products.map((product) => (
                                    <ProductCard key={product.id} {...product} />
                                ))}
                            </div>
                        </div>
                    )}

                    {messageType === "Order" && orders.length > 0 && (
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm font-medium text-violet-700">
                                <Package className="w-4 h-4" />
                                <span>Order Items ({orders.length})</span>
                            </div>
                            <div className="space-y-3">
                                {orders.map((order) => (
                                    <OrderItemCard key={order.id} {...order} />
                                ))}
                            </div>
                            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-gray-600">
                                        Order Total
                                    </span>
                                    <span className="text-xl font-bold text-gray-900">
                                        ${orders.reduce((sum, item) =>
                                            sum + (parseFloat(item.productPrice) * item.quantity), 0
                                        ).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {messageType === "Cart" && cart.length > 0 && (
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm font-medium text-violet-700">
                                <ShoppingCart className="w-4 h-4" />
                                <span>Shopping Cart ({cart.length} items)</span>
                            </div>
                            <div className="space-y-3">
                                {cart.map((item) => (
                                    <CartItemCard key={item.id} {...item} />
                                ))}
                            </div>
                            <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="font-medium text-gray-900">
                                            ${cart.reduce((sum, item) =>
                                                sum + (parseFloat(item.productPrice) * item.quantity), 0
                                            ).toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="pt-2 border-t border-gray-200">
                                        <div className="flex justify-between items-center">
                                            <span className="text-base font-semibold text-gray-900">
                                                Total
                                            </span>
                                            <span className="text-xl font-bold text-gray-900">
                                                ${cart.reduce((sum, item) =>
                                                    sum + (parseFloat(item.productPrice) * item.quantity), 0
                                                ).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Text Only - No additional data */}
                    {messageType === "Text" && (
                        <div className="text-sm text-gray-800">
                            {/* Message already displayed above */}
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}