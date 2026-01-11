import { prisma } from '@/lib/prisma'
import ProductCard from '@/components/product-card'
import { serializeProduct } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const products = await prisma.product.findMany()

  return (
    <div className="space-y-8">
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Welcome to Our Store</h1>
        <p className="text-lg text-muted-foreground">
          Discover our amazing collection of products.
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={serializeProduct(product)} />
        ))}
      </div>
    </div>
  )
}
