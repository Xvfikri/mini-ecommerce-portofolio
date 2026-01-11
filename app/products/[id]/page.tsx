import Image from 'next/image'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import AddToCartButton from '@/components/add-to-cart-button'
import { serializeProduct } from '@/lib/utils'

export default async function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const product = await prisma.product.findUnique({
        where: { id },
    })

    if (!product) {
        notFound()
    }

    const serializedProduct = serializeProduct(product)

    return (
        <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border bg-background">
                <Image
                    src={serializedProduct.image}
                    alt={serializedProduct.name}
                    fill
                    className="object-cover"
                    priority
                />
            </div>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">{serializedProduct.name}</h1>
                    <p className="text-2xl font-bold mt-2">${serializedProduct.price.toFixed(2)}</p>
                </div>
                <p className="text-muted-foreground">{serializedProduct.description}</p>
                <div className="flex items-center gap-4">
                    <AddToCartButton product={serializedProduct} />
                </div>
            </div>
        </div>
    )
}
