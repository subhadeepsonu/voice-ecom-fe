import z from "zod"

const ProductCardPropsSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    price: z.string(),
    imageUrl: z.string().optional().nullable(),
});

export type ProductItem = z.infer<typeof ProductCardPropsSchema>

const OrderStatusSchema = z.enum(['placed', 'shipped', 'delivered', 'cancelled']);

export type OrderStatus = z.infer<typeof OrderStatusSchema>;

const OrderItemSchema = z.object({
    id: z.string(),
    productId: z.string(),
    productName: z.string(),
    productPrice: z.string(),
    productImage: z.string().optional().nullable(),
    quantity: z.number(),
});

export type OrderItem = z.infer<typeof OrderItemSchema>;

const CartItemSchema = z.object({
    id: z.string(),
    productName: z.string(),
    productPrice: z.string(),
    productImage: z.string().optional().nullable(),
    quantity: z.number(),
});

export type CartItem = z.infer<typeof CartItemSchema>;

const CartComponentPropsSchema = z.object({
    id: z.string(),
    userId: z.string(),
    items: z.array(CartItemSchema),
    messageType: z.enum(["Text", "Cart"]),
    message: z.string()
});

export type CartComponentProps = z.infer<typeof CartComponentPropsSchema>;

type messageType = "Text" | "Product" | "Order" | "Cart"
type usertype = "user" | "AI"
export type MessageProps = {
    messageType: messageType
    userType: usertype
    orders: OrderItem[]
    products: ProductItem[]
    cart: CartItem[]
    message: string
}