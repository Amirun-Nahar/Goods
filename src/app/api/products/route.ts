import { NextResponse } from "next/server"
import { getProducts, createProduct } from "@/lib/products"
import { auth } from "@/auth"

export async function GET() {
  return NextResponse.json(getProducts())
}

export async function POST(request: Request) {
  try {
    const session = await auth()
    
    // Log auth attempt for debugging
    console.log('Auth check:', { 
      hasSession: !!session,
      hasUser: !!session?.user,
      hasToken: !!session?.accessToken
    })
    
    if (!session?.user) {
      console.error('Unauthorized: No session or user')
      return new NextResponse(
        JSON.stringify({ error: "Unauthorized", details: "Please sign in to continue" }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const body = await request.json()
    
    // Log the request for debugging
    console.log('Received product creation request:', body)
    
    // Validate required fields
    if (!body.name || !body.description || typeof body.price !== 'number') {
      console.error('Validation failed:', { name: !!body.name, description: !!body.description, price: typeof body.price })
      return new NextResponse(
        JSON.stringify({ error: "Missing or invalid fields", details: { name: !!body.name, description: !!body.description, price: typeof body.price } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const product = createProduct(body)
    console.log('Product created successfully:', product)
    return NextResponse.json(product)
  } catch (error) {
    console.error('Error in POST /api/products:', error)
    return new NextResponse(
      JSON.stringify({ error: "Failed to process request", details: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
