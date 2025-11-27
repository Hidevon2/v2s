export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Clothing Business Analytics System</h1>
      <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '3rem' }}>
        Comprehensive analytics dashboard for clothing business with descriptive, predictive, and prescriptive insights
      </p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        <a 
          href="/sales" 
          className="nav-card"
          style={{
            display: 'block',
            padding: '2rem',
            backgroundColor: '#0070f3',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: '1.5rem' }}>📊 Sales Analytics</h2>
          <p>View monthly sales trends, seasonal patterns, and 20 data points across 12 months with October Christmas trends</p>
        </a>

        <a 
          href="/analytics" 
          className="nav-card"
          style={{
            display: 'block',
            padding: '2rem',
            backgroundColor: '#ff9800',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: '1.5rem' }}>📈 Business Analytics</h2>
          <p>Descriptive, Predictive, and Prescriptive analytics with daily, weekly, and average sales charts</p>
        </a>

        <a 
          href="/products" 
          className="nav-card"
          style={{
            display: 'block',
            padding: '2rem',
            backgroundColor: '#28a745',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: '1.5rem' }}>🛍️ Product Management</h2>
          <p>Add, edit, and delete products. Manage your inventory and product catalog</p>
        </a>
      </div>

      <div style={{
        marginTop: '3rem',
        padding: '1.5rem',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        borderLeft: '4px solid #0070f3'
      }}>
        <h3 style={{ marginTop: 0 }}>Key Features:</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li><strong>20 Sales Records</strong> distributed across 12 months</li>
          <li><strong>Seasonal Trends:</strong> Flash sales for shorts/t-shirts, Christmas sales</li>
          <li><strong>Philippines Early Christmas:</strong> Higher average sales in October</li>
          <li><strong>Product Management:</strong> Full CRUD operations for products</li>
          <li><strong>Analytics Dashboard:</strong> Visual charts and statistics</li>
        </ul>
      </div>
    </main>
  )
}

