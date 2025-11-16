const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

export async function getProducts() {
  try {
    const res = await fetch(`${API_URL}/api/products`)
    if (!res.ok) throw new Error('Failed to fetch products')
    return res.json()
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}

export async function getHealth() {
  try {
    const res = await fetch(`${API_URL}/health`)
    return res.json()
  } catch (error) {
    console.error('Error:', error)
    return null
  }
}
