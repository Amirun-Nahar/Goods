import { redirect } from "next/navigation"
import { auth } from "@/auth"
import AddProductForm from "./AddProductForm"

export default async function AddProductPage() {
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Add New Product
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Fill in the details below to create a new product listing in your inventory.
          </p>
        </div>
        <div className="backdrop-blur-sm bg-white/30 dark:bg-gray-800/30 rounded-2xl shadow-xl ring-1 ring-gray-900/5 dark:ring-white/10 overflow-hidden">
          <AddProductForm />
        </div>
      </div>
    </div>
  )
}