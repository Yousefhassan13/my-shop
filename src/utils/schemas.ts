import { z } from 'zod';
import type {
  ApiResponse,
  CartItem,
  Order,
  Product,
  ProductResponse,
  Review,
  ShippingInfo,
  User,
} from '../data/products.js';

export const ReviewSchema: z.ZodType<Review> = z.object({
  name: z.string(),
  rating: z.number(),
  comment: z.string(),
});

export const ProductSchema: z.ZodType<Product> = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  image: z.string(),
  category: z.string(),
  reviews: z.array(ReviewSchema),
});

export const CartItemSchema: z.ZodType<CartItem> = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  image: z.string(),
  category: z.string(),
  reviews: z.array(ReviewSchema),
  quantity: z.number(),
});

export const UserSchema: z.ZodType<User> = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
});

export const ProductResponseSchema: z.ZodType<ProductResponse> = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  category: z.string(),
  thumbnail: z.string(),
});

export const ApiResponseSchema: z.ZodType<ApiResponse> = z.object({
  products: z.array(ProductResponseSchema),
});

export const ShippingInfoSchema: z.ZodType<ShippingInfo> = z.object({
  fullName: z.string(),
  shippingAddress: z.string(),
  phoneNumber: z.string(),
});

export const OrderSchema: z.ZodType<Order> = z.object({
  id: z.string(),
  userEmail: z.string(),
  items: z.array(CartItemSchema),
  total: z.number(),
  shipping: ShippingInfoSchema,
  createdAt: z.string(),
  status: z.literal('pending'),
});

export const CartItemsSchema: z.ZodType<CartItem[]> =
  z.array(CartItemSchema);

export const ReviewsSchema: z.ZodType<Record<number, Review[]>> = z.record(
  z.coerce.number(),
  z.array(ReviewSchema)
);

export const OrdersSchema: z.ZodType<Order[]> = z.array(OrderSchema);
