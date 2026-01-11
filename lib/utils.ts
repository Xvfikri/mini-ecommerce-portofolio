import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Product } from "@prisma/client"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export type SerializedProduct = Omit<Product, 'price'> & {
    price: number
}

export function serializeProduct(product: Product): SerializedProduct {
    return {
        ...product,
        price: product.price.toNumber(),
    }
}
