'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart'
import { useToast } from '@/hooks/use-toast'
import { SerializedProduct } from '@/lib/utils'

interface ProductCardProps {
    product: SerializedProduct
}

export default function ProductCard({ product }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem)
    const { toast } = useToast()

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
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
        <Link href={`/products/${product.id}`}>
            <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                    <div className="relative aspect-square w-full overflow-hidden rounded-t-lg">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-4">
                    <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                    <p className="mt-2 text-lg font-bold">${product.price.toFixed(2)}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                    <Button className="w-full" onClick={handleAddToCart}>
                        Add to Cart
                    </Button>
                </CardFooter>
            </Card>
        </Link>
    )
}
