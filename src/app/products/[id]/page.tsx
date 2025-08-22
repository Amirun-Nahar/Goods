import { notFound } from "next/navigation"
import { Product } from "@/types/product"

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`http://localhost:3000/api/products/${id}`, {
    cache: "no-store",
  })
  
  if (!res.ok) {
    notFound()
  }

  return res.json()
}

interface ProductPageProps {
  params: { id: string }
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  // Ensure params.id is properly awaited
  const { id } = await Promise.resolve(params)
  const product = await getProduct(id)

  return (
    <div className="min-h-[80vh] py-12 sm:py-16 lg:py-20 flex items-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 w-full">
        <div className="glass-card overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10">
            {/* Product Header */}
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                {product.name}
              </h1>
              <div className="mt-4">
                <p className="text-3xl font-bold gradient-text">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Product Description */}
            <div className="mt-8 sm:mt-10">
              <div className="prose prose-gray dark:prose-invert mx-auto text-center">
                <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="mt-8 sm:mt-10 flex justify-center">
              <button
                type="button"
                className="btn-primary py-3 sm:py-4 px-8 sm:px-10 w-full sm:w-auto min-w-[200px]"
              >
                Add to cart
              </button>
            </div>

            {/* Product Details */}
            <div className="mt-8 sm:mt-10 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">
                  Product Details
                </h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Added on: {new Date(product.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Last updated: {new Date(product.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
