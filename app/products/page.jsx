'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingProduct, setEditingProduct] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [apiBaseUrl, setApiBaseUrl] = useState('http://localhost/clothing-api')
  const [formData, setFormData] = useState({
    product_name: '',
    category: '',
    price: '',
    stock_qty: ''
  })

  const fetchProducts = async (baseUrl) => {
    const url = baseUrl || apiBaseUrl || 'http://localhost/clothing-api'
    try {
      const response = await fetch(`${url}/get_products.php`)
      if (!response.ok) throw new Error('Network response was not ok')
      const data = await response.json()
      setProducts(data)
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  // Determine correct API base URL
  useEffect(() => {
    const testApiPaths = [
      'http://localhost/clothing-api',
      'http://localhost/v2/my-app/htdocs/clothing-api'
    ]
    
    const testApi = async (paths, index = 0) => {
      if (index >= paths.length) {
        // Use first path as default
        setApiBaseUrl('http://localhost/clothing-api')
        fetchProducts('http://localhost/clothing-api')
        return
      }
      
      try {
        const testUrl = `${paths[index]}/test.php`
        const response = await fetch(testUrl)
        if (response.ok) {
          setApiBaseUrl(paths[index])
          fetchProducts(paths[index])
          return
        }
      } catch (err) {
        // Try next path
        testApi(paths, index + 1)
      }
    }
    
    testApi(testApiPaths)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${apiBaseUrl}/add_product.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const result = await response.json()
      if (result.success) {
        setShowAddForm(false)
        setFormData({ product_name: '', category: '', price: '', stock_qty: '' })
        fetchProducts()
      } else {
        alert('Error: ' + (result.error || 'Failed to add product'))
      }
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  const handleEditProduct = (product) => {
    setEditingProduct(product)
    setFormData({
      product_name: product.product_name,
      category: product.category,
      price: product.price,
      stock_qty: product.stock_qty
    })
    setShowAddForm(false)
  }

  const handleUpdateProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${apiBaseUrl}/update_product.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: editingProduct.product_id,
          ...formData
        })
      })
      const result = await response.json()
      if (result.success) {
        setEditingProduct(null)
        setFormData({ product_name: '', category: '', price: '', stock_qty: '' })
        fetchProducts()
      } else {
        alert('Error: ' + (result.error || 'Failed to update product'))
      }
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product? This will also delete all associated sales records.')) {
      return
    }
    try {
      const response = await fetch(`${apiBaseUrl}/delete_product.php?product_id=${productId}`, {
        method: 'DELETE'
      })
      const result = await response.json()
      if (result.success) {
        fetchProducts()
      } else {
        alert('Error: ' + (result.error || 'Failed to delete product'))
      }
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  const cancelForm = () => {
    setShowAddForm(false)
    setEditingProduct(null)
    setFormData({ product_name: '', category: '', price: '', stock_qty: '' })
  }

  if (loading) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Product Management</h1>
        <p>Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Product Management</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Product Management</h1>
        <div>
          <Link href="/" style={{ marginRight: '1rem', color: '#0070f3', textDecoration: 'none' }}>
            Home
          </Link>
          <Link href="/sales" style={{ marginRight: '1rem', color: '#0070f3', textDecoration: 'none' }}>
            Sales Analytics
          </Link>
          {!showAddForm && !editingProduct && (
            <button
              onClick={() => setShowAddForm(true)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              + Add Product
            </button>
          )}
        </div>
      </div>

      {(showAddForm || editingProduct) && (
        <div style={{
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f9f9f9',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Product Name:
              </label>
              <input
                type="text"
                name="product_name"
                value={formData.product_name}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Category:
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Price:
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Stock Quantity:
              </label>
              <input
                type="number"
                name="stock_qty"
                value={formData.stock_qty}
                onChange={handleInputChange}
                min="0"
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div>
              <button
                type="submit"
                style={{
                  padding: '0.5rem 1.5rem',
                  backgroundColor: '#0070f3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  marginRight: '0.5rem'
                }}
              >
                {editingProduct ? 'Update' : 'Add'} Product
              </button>
              <button
                type="button"
                onClick={cancelForm}
                style={{
                  padding: '0.5rem 1.5rem',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#0070f3', color: 'white' }}>
            <th style={{ padding: '1rem', textAlign: 'left', border: '1px solid #ddd' }}>ID</th>
            <th style={{ padding: '1rem', textAlign: 'left', border: '1px solid #ddd' }}>Product Name</th>
            <th style={{ padding: '1rem', textAlign: 'left', border: '1px solid #ddd' }}>Category</th>
            <th style={{ padding: '1rem', textAlign: 'right', border: '1px solid #ddd' }}>Price</th>
            <th style={{ padding: '1rem', textAlign: 'right', border: '1px solid #ddd' }}>Stock</th>
            <th style={{ padding: '1rem', textAlign: 'center', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr
              key={product.product_id}
              style={{
                backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white',
                transition: 'background-color 0.2s'
              }}
            >
              <td style={{ padding: '1rem', border: '1px solid #ddd' }}>{product.product_id}</td>
              <td style={{ padding: '1rem', border: '1px solid #ddd', fontWeight: 'bold' }}>
                {product.product_name}
              </td>
              <td style={{ padding: '1rem', border: '1px solid #ddd' }}>{product.category}</td>
              <td style={{ padding: '1rem', textAlign: 'right', border: '1px solid #ddd' }}>
                ₱{parseFloat(product.price).toFixed(2)}
              </td>
              <td style={{ padding: '1rem', textAlign: 'right', border: '1px solid #ddd' }}>
                {product.stock_qty}
              </td>
              <td style={{ padding: '1rem', textAlign: 'center', border: '1px solid #ddd' }}>
                <button
                  onClick={() => handleEditProduct(product)}
                  style={{
                    padding: '0.4rem 0.8rem',
                    backgroundColor: '#ffc107',
                    color: 'black',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginRight: '0.5rem',
                    fontSize: '0.9rem'
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteProduct(product.product_id)}
                  style={{
                    padding: '0.4rem 0.8rem',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

