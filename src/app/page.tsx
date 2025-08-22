import Link from "next/link"
import { getProducts } from "@/lib/products"

export default async function Home() {
  return (
    <div className="space-y-16 sm:space-y-24 overflow-hidden">
      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
          <div className="text-center lg:text-left max-w-3xl mx-auto lg:mx-0">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold tracking-tight">
              <span className="block gradient-text">Premium Products</span>
              <span className="block mt-2 text-gray-900 dark:text-white">for Premium Customers</span>
            </h1>
            <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300">
              Discover our curated collection of high-quality products. Each item is carefully selected to ensure the best experience for our customers.
            </p>
            <div className="mt-8 sm:mt-10">
              <Link
                href="/products"
                className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
              >
                Browse Collection
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Product Highlights Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Featured Products
            </h2>
            <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300">
              Check out some of our most popular items
            </p>
          </div>

          <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Featured Products */}
            {(await getProducts()).slice(0, 3).map((product) => (
              <div key={product.id} className="glass-card hover-card">
                <div className="p-4 sm:p-6 flex flex-col h-full">
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-300 flex-grow line-clamp-3 sm:line-clamp-4">
                    {product.description}
                  </p>
                  <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between sm:items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      ${product.price.toFixed(2)}
                    </span>
                    <Link
                      href={`/products/${product.id}`}
                      className="btn-primary py-2 px-4 text-center sm:text-left"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 sm:mt-16 text-center">
            <Link
              href="/products"
              className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
            >
              View All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}