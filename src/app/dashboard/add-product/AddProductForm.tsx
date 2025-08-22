'use client'

import { useFormStatus } from 'react-dom'
import { useRouter } from 'next/navigation'
import { Spinner } from "@/components/Spinner"
import toast from "react-hot-toast"
import { createProduct } from './actions'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex justify-center items-center py-3 px-6 border border-transparent text-base font-medium rounded-xl text-white bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-200 ease-in-out transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 dark:focus:ring-gray-300 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
    >
      {pending ? (
        <>
          <Spinner className="w-5 h-5 mr-3" />
          Creating...
        </>
      ) : (
        'Create Product'
      )}
    </button>
  )
}

export default function AddProductForm() {
  const router = useRouter()

  async function handleSubmit(formData: FormData) {
    const result = await createProduct(formData)
    if (result.success) {
      toast.success("Product created successfully!")
      router.push('/products')
    } else {
      toast.error(result.error || "Failed to create product. Please try again.")
    }
  }

  return (
    <form action={handleSubmit} className="relative">
      <div className="px-6 py-8 sm:p-10 space-y-8">
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-base font-medium text-gray-900 dark:text-white mb-2">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              placeholder="Enter product name"
              className="block w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-300 focus:border-transparent transition duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-base"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-base font-medium text-gray-900 dark:text-white mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              required
              placeholder="Describe your product"
              className="block w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-300 focus:border-transparent transition duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-base resize-none"
            />
          </div>

          <div>
            <label htmlFor="price" className="block text-base font-medium text-gray-900 dark:text-white mb-2">
              Price
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <span className="text-gray-500 dark:text-gray-400">$</span>
              </div>
              <input
                type="number"
                name="price"
                id="price"
                required
                min="0"
                step="0.01"
                placeholder="0.00"
                className="block w-full pl-8 pr-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-300 focus:border-transparent transition duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500 text-base"
              />
            </div>
          </div>


        </div>

        <div className="pt-6">
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </div>
      </div>
    </form>
  )
}