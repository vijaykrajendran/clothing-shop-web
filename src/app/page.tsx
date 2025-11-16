'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [status, setStatus] = useState('Loading...')

  useEffect(() => {
    fetch('http://localhost:5000/health')
      .then(r => r.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus('Offline'))
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">👕 Clothing Shop</h1>
          <Link href="/cart" className="text-blue-600 hover:text-blue-700 font-bold">
            🛒 Cart
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Welcome to Our Store</h2>
          <p className="text-gray-600 mb-8">
            Discover amazing clothing items at great prices!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Link href="/products" className="bg-blue-50 p-6 rounded-lg hover:shadow-lg transition">
              <h3 className="font-bold text-lg mb-2">🛍️ Shop</h3>
              <p className="text-gray-600">Browse our collection</p>
            </Link>
            <Link href="/cart" className="bg-green-50 p-6 rounded-lg hover:shadow-lg transition">
              <h3 className="font-bold text-lg mb-2">🛒 Cart</h3>
              <p className="text-gray-600">Manage your items</p>
            </Link>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-2">💳 Checkout</h3>
              <p className="text-gray-600">Secure payment</p>
            </div>
          </div>

          <div className="mb-8 p-4 bg-gray-100 rounded">
            <p className="text-sm">
              Backend Status: <span className={`font-bold ${status === 'OK' ? 'text-green-600' : 'text-red-600'}`}>
                {status}
              </span>
            </p>
          </div>

          <Link href="/products">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-bold text-lg">
              Start Shopping →
            </button>
          </Link>
        </div>
      </div>
    </main>
  )
}
