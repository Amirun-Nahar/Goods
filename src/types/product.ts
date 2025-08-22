export interface Product {
  id: string
  name: string
  description: string
  price: number
  createdAt: string
  updatedAt: string
}

export interface CreateProductInput {
  name: string
  description: string
  price: number
}
