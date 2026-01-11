'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart'

export default function SuccessPage() {
    const clearCart = useCartStore((state) => state.clearCart)

    useEffect(() => {
        clearCart()
    }, [clearCart])

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="text-green-500">
                <CheckCircle className="w-24 h-24" />
            </div>
            <h1 className="text-3xl font-bold">Thank you for your order!</h1>
            <p className="text-muted-foreground max-w-md">
                Your payment was successful and your order is being processed. You will receive an email confirmation shortly.
            </p>
            <Link href="/">
                <Button size="lg">Continue Shopping</Button>
            </Link>
        </div>
    )
}
