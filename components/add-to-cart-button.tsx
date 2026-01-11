'use client'

import { SerializedProduct } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart'
import { useToast } from '@/hooks/use-toast'

export default function AddToCartButton({ product }: { product: SerializedProduct }) {
    const addItem = useCartStore((state) => state.addItem)
    const { toast } = useToast()

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
        })
        toast({
            title: 'Added to cart',
            description: `${product.name} has been added to your cart.`,
        })
    }

    return (
        <Button size="lg" onClick={handleAddToCart}>
            Add to Cart
        </Button>
    )
}
