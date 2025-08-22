import { NextResponse } from "next/server"
import { getProductById } from "@/lib/products"

interface RouteContext {
  params: { id: string }
}

export async function GET(
  request: Request,
  context: RouteContext
) {
  const { id } = await Promise.resolve(context.params)
  const product = getProductById(id)
  
  if (!product) {
    return new NextResponse("Product not found", { status: 404 })
  }

  return NextResponse.json(product)
}
