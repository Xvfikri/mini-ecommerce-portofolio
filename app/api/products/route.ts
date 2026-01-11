import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')

    const products = await prisma.product.findMany({
        where: search
            ? {
                OR: [
                    { name: { contains: search } }, // SQLite doesn't support mode: 'insensitive' easily without extension, keeping simple
                    { description: { contains: search } },
                ],
            }
            : undefined,
    })

    return NextResponse.json(products)
}

export async function POST(request: Request) {
    const body = await request.json()
    const product = await prisma.product.create({
        data: {
            name: body.name,
            description: body.description,
            price: body.price,
            image: body.image,
            stock: body.stock,
        },
    })
    return NextResponse.json(product)
}
