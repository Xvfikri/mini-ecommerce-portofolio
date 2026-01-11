'use client'

import { Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'

export default function DeleteProductButton({ id }: { id: string }) {
    const router = useRouter()
    const { toast } = useToast()

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this product?')) return

        try {
            await fetch(`/api/products/${id}`, {
                method: 'DELETE',
            })
            toast({
                title: 'Product deleted',
                description: 'The product has been removed successfully.',
            })
            router.refresh()
        } catch {
            toast({
                title: 'Error',
                description: 'Failed to delete product.',
                variant: 'destructive',
            })
        }
    }

    return (
        <Button variant="ghost" size="icon" className="text-destructive" onClick={handleDelete}>
            <Trash2 className="h-4 w-4" />
        </Button>
    )
}
