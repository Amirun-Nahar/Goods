import Link from "next/link"
import { Product } from "@/types/product"

async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  })
  
  if (!res.ok) {
    throw new Error("Failed to fetch products")
  }

  return res.json()
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Our Products
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
            Browse through our collection of premium products
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="glass-card hover-card group">
              <div className="p-6 flex flex-col h-full">
                <div className="h-48 bg-white/50 dark:bg-gray-800/50 rounded-xl mb-6 overflow-hidden group-hover:scale-105 transition-transform duration-200">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-4xl text-gray-400 dark:text-gray-500">📦</div>
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-200">
                  {product.name}
                </h3>
                <p className="mt-3 text-base text-gray-600 dark:text-gray-300 flex-grow line-clamp-3">
                  {product.description}
                </p>
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-2xl font-heading font-bold text-gray-900 dark:text-white">
                    ${product.price.toFixed(2)}
                  </span>
                  <Link
                    href={`/products/${product.id}`}
                    className="btn-primary py-2 px-4"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
