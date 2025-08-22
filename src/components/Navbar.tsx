import Link from "next/link"
import { auth, signOut } from "@/auth"
import { ThemeToggle } from "./ThemeToggle"

export async function Navbar() {
  const session = await auth()
  
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link 
                href="/" 
                className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity"
              >
                Goods
              </Link>
            </div>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
              <Link
                href="/products"
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
              >
                Products
              </Link>
              {session?.user && (
                <Link
                  href="/dashboard/add-product"
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
                >
                  Add Product
                </Link>
              )}
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            <ThemeToggle />
            {session?.user ? (
              <form action={async () => {
                "use server"
                await signOut()
              }}>
                <button
                  type="submit"
                  className="btn-secondary"
                >
                  Sign Out
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="btn-primary"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
