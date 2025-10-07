import { Card, CardContent } from '@/components/ui/card';
import type { ProductItem } from '@/types/type';



export default function ProductCard({
    name,
    description,
    price,
    imageUrl
}: ProductItem) {
    return (
        <Card className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow duration-200">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                    src={imageUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'}
                    alt={name}
                    className="w-full h-full object-cover"
                />
            </div>

            <CardContent className="p-4">
                {/* Product Name */}
                <h3 className="font-semibold text-gray-900 text-base mb-1 line-clamp-2">
                    {name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    {description}
                </p>


                {/* Price */}
                <span className="text-xl font-bold text-gray-900">
                    ${price}
                </span>
            </CardContent>
        </Card>
    );
}