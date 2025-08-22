import { Product, CreateProductInput } from "@/types/product"

// In-memory store for products
let products: Product[] = [
  {
    id: "1",
    name: "Premium Smartwatch Pro",
    description: "Advanced smartwatch with health monitoring, GPS tracking, and premium build quality. Features include heart rate monitoring, sleep tracking, and 5-day battery life.",
    price: 299.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Leather Weekend Bag",
    description: "Handcrafted full-grain leather weekend bag with dedicated laptop compartment, shoe compartment, and premium metal hardware. Perfect for short trips.",
    price: 249.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Smart Home Speaker",
    description: "Premium wireless speaker with room-filling sound, voice control, and multi-room audio support. Features include HD audio streaming and smart home integration.",
    price: 179.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Wireless Noise-Canceling Headphones",
    description: "Over-ear headphones with active noise cancellation, 30-hour battery life, and premium audio drivers. Includes touch controls and voice assistant support.",
    price: 349.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Professional Camera Drone",
    description: "4K camera drone with 3-axis gimbal stabilization, 30-minute flight time, and obstacle avoidance. Perfect for aerial photography and videography.",
    price: 799.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    name: "Minimalist Desk Lamp",
    description: "Modern LED desk lamp with wireless charging base, adjustable color temperature, and touch controls. Features include auto-dimming and memory function.",
    price: 89.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "7",
    name: "Premium Coffee Maker",
    description: "Smart coffee maker with built-in grinder, programmable brewing, and temperature control. Includes thermal carafe and water filtration system.",
    price: 199.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "8",
    name: "Ergonomic Office Chair",
    description: "High-end ergonomic office chair with adjustable lumbar support, 4D armrests, and breathable mesh back. Perfect for long working hours.",
    price: 449.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "9",
    name: "Smart Fitness Mirror",
    description: "Interactive fitness mirror with live and on-demand workouts, form correction, and progress tracking. Includes heart rate monitoring and smart home integration.",
    price: 1499.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "10",
    name: "Premium Mechanical Keyboard",
    description: "Customizable mechanical keyboard with hot-swappable switches, RGB backlighting, and aluminum frame. Includes wrist rest and premium PBT keycaps.",
    price: 159.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export const getProducts = () => products

export const getProductById = (id: string) => {
  return products.find((p) => p.id === id)
}

export const createProduct = (input: CreateProductInput): Product => {
  const newProduct: Product = {
    id: (products.length + 1).toString(),
    ...input,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  products.push(newProduct)
  return newProduct
}
