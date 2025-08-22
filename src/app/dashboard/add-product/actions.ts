'use server'

import { auth } from "@/auth"
import { redirect } from "next/navigation"

export async function createProduct(formData: FormData) {
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }
  
  try {
    const name = formData.get("name") as string
    const description = formData.get("description") as string
    const priceStr = formData.get("price") as string
    
    if (!name || !description || !priceStr) {
      throw new Error("Missing required fields")
    }

    const price = parseFloat(priceStr)
    if (isNaN(price) || price < 0) {
      throw new Error("Invalid price")
    }

    const product = {
      name,
      description,
      price,
    }

    // Log the request for debugging
    console.log('Creating product:', product)

    // Get the session token
    const headers = new Headers({
      "Content-Type": "application/json",
    })

    // Add authorization header if we have a session
    if (session?.accessToken) {
      headers.append("Authorization", `Bearer ${session.accessToken}`)
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/products`, {
      method: "POST",
      headers,
      body: JSON.stringify(product),
      credentials: 'include',
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error('API Error:', errorText)
      throw new Error(errorText || "Failed to create product")
    }

    return { success: true }
  } catch (error) {
    console.error("Error creating product:", error)
    return { success: false, error: "Failed to create product" }
  }
}
