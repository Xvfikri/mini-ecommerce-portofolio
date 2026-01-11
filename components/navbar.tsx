'use client'

import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { Button } from '@/components/ui/button'

export default function Navbar() {
    const items = useCartStore((state) => state.items)
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <nav className="border-b">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold">
                    Store
                </Link>
                <div className="flex items-center gap-4">
                    <Link href="/admin/products">
                        <Button variant="ghost">Admin</Button>
                    </Link>
                    <Link href="/cart">
                        <Button variant="outline" className="relative">
                            <ShoppingCart className="h-5 w-5 mr-2" />
                            Cart
                            {itemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                    {itemCount}
                                </span>
                            )}
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}
