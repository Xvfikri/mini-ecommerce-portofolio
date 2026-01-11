import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    typescript: true,
})

interface CartItem {
    id: string
    name: string
    price: number
    quantity: number
    image: string
}

export async function POST(request: Request) {
    const body = await request.json()
    const { items } = body

    if (!items || items.length === 0) {
        return new NextResponse('No items in cart', { status: 400 })
    }

    // Create order in DB first (pending)
    const order = await prisma.order.create({
        data: {
            total: items.reduce((acc: number, item: CartItem) => acc + item.price * item.quantity, 0),
            items: {
                create: items.map((item: CartItem) => ({
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price,
                })),
            },
        },
    })

    const line_items = items.map((item: CartItem) => ({
        price_data: {
            currency: 'usd',
            product_data: {
                name: item.name,
                images: [item.image],
            },
            unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
    }))

    const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items,
        mode: 'payment',
        success_url: `${request.headers.get('origin')}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${request.headers.get('origin')}/cart`,
        metadata: {
            orderId: order.id,
        },
    })

    await prisma.order.update({
        where: { id: order.id },
        data: { stripeSessionId: session.id },
    })

    return NextResponse.json({ sessionId: session.id })
}
