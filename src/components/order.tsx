import { Package, Truck, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { OrderComponentProps } from '@/types/type';



const statusConfig = {
  placed: {
    icon: Clock,
    label: 'Order Placed',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
  },
  shipped: {
    icon: Truck,
    label: 'Shipped',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
  },
  delivered: {
    icon: CheckCircle2,
    label: 'Delivered',
    color: 'bg-green-100 text-green-700 border-green-200',
  },
  cancelled: {
    icon: XCircle,
    label: 'Cancelled',
    color: 'bg-red-100 text-red-700 border-red-200',
  },
};

export default function OrderComponent({
  id,
  status,
  items = [],
  createdAt,
}: OrderComponentProps) {
  const StatusIcon = statusConfig[status].icon;
  
  const orderTotal = items.reduce(
    (sum, item) => sum + parseFloat(item.productPrice) * item.quantity,
    0
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Card className="overflow-hidden">
      {/* Order Header */}
      <CardHeader className="bg-gray-50 border-b">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg mb-1">Order #{id.slice(0, 8)}</CardTitle>
            <p className="text-sm text-gray-600">
              Placed on {formatDate(createdAt)}
            </p>
          </div>
          
          <Badge className={`${statusConfig[status].color} w-fit`}>
            <StatusIcon className="w-4 h-4 mr-1" />
            {statusConfig[status].label}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Order Items */}
        <div className="space-y-4 mb-6">
          <h3 className="font-semibold text-gray-900">Order Items</h3>
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              {/* Product Image */}
              <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={item.productImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
                  alt={item.productName}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2">
                  {item.productName}
                </h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-600">
                    Qty: {item.quantity} × ${parseFloat(item.productPrice).toFixed(2)}
                  </span>
                  <span className="font-semibold text-gray-900">
                    ${(parseFloat(item.productPrice) * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        {/* Order Total */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900">Order Total</span>
          <span className="text-2xl font-bold text-gray-900">
            ${orderTotal.toFixed(2)}
          </span>
        </div>

        {/* Status Timeline (for non-cancelled orders) */}
        {status !== 'cancelled' && (
          <>
            <Separator className="my-6" />
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Order Status</h3>
              <div className="space-y-3">
                <div className={`flex items-center space-x-3 ${status === 'placed' || status === 'shipped' || status === 'delivered' ? 'text-green-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${status === 'placed' || status === 'shipped' || status === 'delivered' ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <Package className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Order Placed</span>
                </div>
                <div className={`flex items-center space-x-3 ${status === 'shipped' || status === 'delivered' ? 'text-green-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${status === 'shipped' || status === 'delivered' ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Shipped</span>
                </div>
                <div className={`flex items-center space-x-3 ${status === 'delivered' ? 'text-green-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${status === 'delivered' ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Delivered</span>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}