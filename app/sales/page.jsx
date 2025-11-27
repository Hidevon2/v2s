'use client'

import { useState, useEffect } from 'react'

export default function SalesPage() {
  const [salesData, setSalesData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const testApiPaths = [
      'http://localhost/clothing-api',
      'http://localhost/v2/my-app/htdocs/clothing-api'
    ]
    
    const tryFetch = async (paths, index = 0) => {
      if (index >= paths.length) {
        setError('Unable to connect to API. Please check: 1) Apache is running in XAMPP, 2) Database is imported, 3) API files are in htdocs/clothing-api/')
        setLoading(false)
        return
      }
      
      try {
        // Test if API is accessible
        const testUrl = `${paths[index]}/test.php`
        const testResponse = await fetch(testUrl)
        if (testResponse.ok) {
          // API is accessible, fetch sales data
          const response = await fetch(`${paths[index]}/get_sales.php`)
          if (!response.ok) {
            throw new Error('Network response was not ok')
          }
          const data = await response.json()
          setSalesData(data)
          setLoading(false)
          return
        }
      } catch (err) {
        // Try next path
        tryFetch(paths, index + 1)
      }
    }
    
    tryFetch(testApiPaths)
  }, [])

  if (loading) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Monthly Sales Summary</h1>
        <p>Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Monthly Sales Summary</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Monthly Sales Summary</h1>
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse', 
        marginTop: '2rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#0070f3', color: 'white' }}>
            <th style={{ padding: '1rem', textAlign: 'left', border: '1px solid #ddd' }}>Month</th>
            <th style={{ padding: '1rem', textAlign: 'right', border: '1px solid #ddd' }}>Total Sales</th>
          </tr>
        </thead>
        <tbody>
          {salesData.map((item, index) => (
            <tr 
              key={item.month}
              style={{ 
                backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white',
                transition: 'background-color 0.2s'
              }}
            >
              <td style={{ padding: '1rem', border: '1px solid #ddd', fontWeight: 'bold' }}>
                {item.month}
              </td>
              <td style={{ padding: '1rem', textAlign: 'right', border: '1px solid #ddd' }}>
                {item.total_sales.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

