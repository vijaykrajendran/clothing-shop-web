'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/hooks/useCart'

interface Product {
  id: string
  name: string
  price: number
  image?: string
  category?: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    // Fetch from backend
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || [
          { id: '1', name: 'Classic T-Shirt', price: 29.99, category: 'shirts' },
          { id: '2', name: 'Denim Jeans', price: 79.99, category: 'pants' },
          { id: '3', name: 'Summer Dress', price: 59.99, category: 'dresses' },
          { id: '4', name: 'Winter Jacket', price: 149.99, category: 'jackets' },
          { id: '5', name: 'Sports Shorts', price: 39.99, category: 'shorts' },
          { id: '6', name: 'Casual Hoodie', price: 69.99, category: 'hoodies' },
        ])
        setLoading(false)
      })
      .catch(err => {
        console.error('Error:', err)
        // Use default products
        setProducts([
          { id: '1', name: 'Classic T-Shirt', price: 29.99, category: 'shirts' },
          { id: '2', name: 'Denim Jeans', price: 79.99, category: 'pants' },
          { id: '3', name: 'Summer Dress', price: 59.99, category: 'dresses' },
          { id: '4', name: 'Winter Jacket', price: 149.99, category: 'jackets' },
          { id: '5', name: 'Sports Shorts', price: 39.99, category: 'shorts' },
          { id: '6', name: 'Casual Hoodie', price: 69.99, category: 'hoodies' },
        ])
        setLoading(false)
      })
  }, [])

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
    })
    alert(`${product.name} added to cart!`)
  }

  if (loading) return <div className="text-center py-20">Loading...</div>

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">👕 Our Products</h1>
            <Link href="/cart" className="text-blue-600 hover:text-blue-700 font-bold">
              🛒 Cart
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-6xl">👕</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">High quality clothing</p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}