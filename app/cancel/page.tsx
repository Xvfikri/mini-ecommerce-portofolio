import Link from 'next/link'
import { XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CancelPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="text-red-500">
                <XCircle className="w-24 h-24" />
            </div>
            <h1 className="text-3xl font-bold">Order Cancelled</h1>
            <p className="text-muted-foreground max-w-md">
                Your payment was cancelled and you have not been charged.
            </p>
            <div className="flex gap-4">
                <Link href="/cart">
                    <Button variant="outline">Return to Cart</Button>
                </Link>
                <Link href="/">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        </div>
    )
}
