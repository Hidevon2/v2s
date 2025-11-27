'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AnalyticsPage() {
  const [dailyData, setDailyData] = useState([])
  const [weeklyData, setWeeklyData] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [apiBaseUrl, setApiBaseUrl] = useState('http://localhost/clothing-api')

  useEffect(() => {
    const testApiPaths = [
      'http://localhost/clothing-api',
      'http://localhost/v2/my-app/htdocs/clothing-api'
    ]
    
    const loadData = async (baseUrl) => {
      try {
        const [daily, weekly, analyticsData] = await Promise.all([
          fetch(`${baseUrl}/get_daily_sales.php`).then(r => r.json()),
          fetch(`${baseUrl}/get_weekly_sales.php`).then(r => r.json()),
          fetch(`${baseUrl}/get_analytics.php`).then(r => r.json())
        ])
        
        setDailyData(daily)
        setWeeklyData(weekly)
        setAnalytics(analyticsData)
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }
    
    const testApi = async (paths, index = 0) => {
      if (index >= paths.length) {
        setError('Unable to connect to API')
        setLoading(false)
        return
      }
      
      try {
        const testUrl = `${paths[index]}/test.php`
        const response = await fetch(testUrl)
        if (response.ok) {
          setApiBaseUrl(paths[index])
          loadData(paths[index])
          return
        }
      } catch (err) {
        testApi(paths, index + 1)
      }
    }
    
    testApi(testApiPaths)
  }, [])

  // Chart rendering functions
  const renderBarChart = (data, labelKey, valueKey, title, color = '#0070f3') => {
    if (!data || data.length === 0) return <p>No data available</p>
    
    const maxValue = Math.max(...data.map(d => parseFloat(d[valueKey]) || 0))
    
    return (
      <div style={{ marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
        {data.map((item, index) => {
          const value = parseFloat(item[valueKey]) || 0
          const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0
          
          return (
            <div key={index} style={{ marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                <div style={{ width: '150px', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  {item[labelKey]}
                </div>
                <div style={{ flex: 1, height: '25px', backgroundColor: '#e0e0e0', borderRadius: '4px', marginLeft: '1rem' }}>
                  <div style={{
                    width: `${percentage}%`,
                    height: '100%',
                    backgroundColor: color,
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: '0.5rem',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '0.8rem',
                    transition: 'width 0.3s ease'
                  }}>
                    {value > 0 && value.toFixed(0)}
                  </div>
                </div>
                <div style={{ width: '80px', textAlign: 'right', marginLeft: '1rem', fontWeight: 'bold' }}>
                  {value.toLocaleString()}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  const renderLineChart = (data, labelKey, valueKey, title, color = '#28a745') => {
    if (!data || data.length === 0) return <p>No data available</p>
    
    const maxValue = Math.max(...data.map(d => parseFloat(d[valueKey]) || 0))
    const minValue = Math.min(...data.map(d => parseFloat(d[valueKey]) || 0))
    const range = maxValue - minValue || 1
    
    return (
      <div style={{ marginTop: '1rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
        <div style={{ 
          height: '200px', 
          position: 'relative', 
          border: '1px solid #ddd', 
          borderRadius: '8px',
          padding: '1rem',
          backgroundColor: '#fafafa'
        }}>
          <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
            <polyline
              points={data.map((item, index) => {
                const x = (index / (data.length - 1 || 1)) * 100
                const value = parseFloat(item[valueKey]) || 0
                const y = 100 - ((value - minValue) / range) * 100
                return `${x}%,${y}%`
              }).join(' ')}
              fill="none"
              stroke={color}
              strokeWidth="3"
            />
            {data.map((item, index) => {
              const x = (index / (data.length - 1 || 1)) * 100
              const value = parseFloat(item[valueKey]) || 0
              const y = 100 - ((value - minValue) / range) * 100
              return (
                <g key={index}>
                  <circle cx={`${x}%`} cy={`${y}%`} r="4" fill={color} />
                  <text
                    x={`${x}%`}
                    y={`${y}%`}
                    dy="-10"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#666"
                  >
                    {value.toFixed(0)}
                  </text>
                </g>
              )
            })}
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
            {data.map((item, index) => (
              <div key={index} style={{ flex: 1, textAlign: 'center' }}>
                {item[labelKey]}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Business Analytics Dashboard</h1>
        <p>Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Business Analytics Dashboard</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Business Analytics Dashboard</h1>
        <div>
          <Link href="/" style={{ marginRight: '1rem', color: '#0070f3', textDecoration: 'none' }}>Home</Link>
          <Link href="/sales" style={{ marginRight: '1rem', color: '#0070f3', textDecoration: 'none' }}>Sales</Link>
          <Link href="/products" style={{ color: '#0070f3', textDecoration: 'none' }}>Products</Link>
        </div>
      </div>

      {/* Descriptive Analytics */}
      {analytics && analytics.descriptive && (
        <div style={{
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f9f9f9',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ marginTop: 0, color: '#0070f3' }}>📊 Descriptive Analytics</h2>
          
          {analytics.descriptive.summary && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Total Sales</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {parseInt(analytics.descriptive.summary.total_sales || 0).toLocaleString()}
                </div>
              </div>
              <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Average Sales</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {parseFloat(analytics.descriptive.summary.avg_sales || 0).toFixed(1)}
                </div>
              </div>
              <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Min Sales</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {parseInt(analytics.descriptive.summary.min_sales || 0)}
                </div>
              </div>
              <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Max Sales</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {parseInt(analytics.descriptive.summary.max_sales || 0)}
                </div>
              </div>
            </div>
          )}

          {analytics.descriptive.by_month && renderBarChart(
            analytics.descriptive.by_month,
            'month',
            'total',
            'Sales by Month',
            '#0070f3'
          )}
        </div>
      )}

      {/* Daily Sales Chart */}
      <div style={{
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginTop: 0, color: '#28a745' }}>📅 Daily Sales Analysis</h2>
        {dailyData.length > 0 ? (
          <>
            {renderLineChart(
              dailyData.map(d => ({ date: d.date.split('T')[0], sales: d.total_sales })),
              'date',
              'sales',
              'Daily Sales Trend',
              '#28a745'
            )}
            <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
              <strong>Average Daily Sales:</strong> {
                (dailyData.reduce((sum, d) => sum + parseFloat(d.avg_sales || 0), 0) / dailyData.length).toFixed(2)
              }
            </div>
          </>
        ) : (
          <p>No daily sales data available</p>
        )}
      </div>

      {/* Weekly Sales Chart */}
      <div style={{
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginTop: 0, color: '#ff9800' }}>📆 Weekly Sales Analysis</h2>
        {weeklyData.length > 0 ? (
          <>
            {renderBarChart(
              weeklyData.map(w => ({ week: `Week ${w.week_number}`, sales: w.total_sales })),
              'week',
              'sales',
              'Weekly Sales',
              '#ff9800'
            )}
            <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
              <strong>Average Weekly Sales:</strong> {
                (weeklyData.reduce((sum, w) => sum + parseFloat(w.avg_sales || 0), 0) / weeklyData.length).toFixed(2)
              }
            </div>
          </>
        ) : (
          <p>No weekly sales data available</p>
        )}
      </div>

      {/* Predictive Analytics */}
      {analytics && analytics.predictive && (
        <div style={{
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: '#fff3cd',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #ffc107'
        }}>
          <h2 style={{ marginTop: 0, color: '#ff9800' }}>🔮 Predictive Analytics</h2>
          {analytics.predictive.next_month_prediction && (
            <div style={{ marginTop: '1rem' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Next Month Prediction: {analytics.predictive.next_month_prediction} units
              </div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>
                Trend: <strong>{analytics.predictive.trend}</strong>
                {analytics.predictive.trend_value && (
                  <span> ({analytics.predictive.trend_value > 0 ? '+' : ''}{analytics.predictive.trend_value.toFixed(0)} units)</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Prescriptive Analytics */}
      {analytics && analytics.prescriptive && analytics.prescriptive.recommendations && (
        <div style={{
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: '#d1ecf1',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #17a2b8'
        }}>
          <h2 style={{ marginTop: 0, color: '#17a2b8' }}>💡 Prescriptive Analytics (Recommendations)</h2>
          <div style={{ marginTop: '1rem' }}>
            {analytics.prescriptive.recommendations.map((rec, index) => (
              <div key={index} style={{
                marginBottom: '1rem',
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                borderLeft: `4px solid ${
                  rec.type === 'optimize' ? '#28a745' :
                  rec.type === 'improve' ? '#dc3545' :
                  rec.type === 'focus' ? '#0070f3' :
                  rec.type === 'capitalize' ? '#ffc107' : '#17a2b8'
                }`
              }}>
                <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{rec.title}</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>{rec.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

