import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col md:flex-row gap-8">
            <aside className="w-full md:w-64 space-y-4">
                <div className="font-bold text-xl mb-4">Admin Dashboard</div>
                <nav className="flex flex-col gap-2">
                    <Link href="/admin/products">
                        <Button variant="ghost" className="w-full justify-start">
                            Products
                        </Button>
                    </Link>
                    <Link href="/admin/orders">
                        <Button variant="ghost" className="w-full justify-start">
                            Orders
                        </Button>
                    </Link>
                    <Link href="/">
                        <Button variant="outline" className="w-full justify-start mt-8">
                            Back to Store
                        </Button>
                    </Link>
                </nav>
            </aside>
            <main className="flex-1 flex flex-col min-h-[calc(100vh-4rem)]">
                <div className="flex-1">{children}</div>
                <footer className="mt-8 border-t py-6 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Mini E-Commerce Admin. All rights reserved.</p>
                </footer>
            </main>
        </div>
    )
}
