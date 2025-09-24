export default function Home() {
  const features = [
    {
      icon: '📄',
      title: 'Document Analysis',
      description: 'AI Document Processing',
      color: '#78dbff',
      href: '/document-analysis'
    },
    {
      icon: '👥',
      title: 'Team Management',
      description: 'Crew Coordination',
      color: '#ff77c6',
      href: '/team-management'
    },
    {
      icon: '📍',
      title: 'GPS Tracking',
      description: 'Real-time Positioning',
      color: '#00ff88',
      href: '/gps-tracking'
    },
    {
      icon: '⏰',
      title: 'Event Alarms',
      description: 'Rally Schedule Management',
      color: '#feca57',
      href: '/events'
    }
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e2541 0%, #2d3561 50%, #3a4a7a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        <h1 style={{
          fontSize: '3rem',
          color: '#ff77c6',
          marginBottom: '10px'
        }}>
          Rally Planner
        </h1>
        <p style={{
          color: 'rgba(255,255,255,0.7)',
          fontSize: '1.2rem'
        }}>
          Next-generation rally logistics platform powered by AI
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '20px',
        maxWidth: '800px',
        width: '100%'
      }}>
        {features.map((feature, index) => (
          <a
            key={index}
            href={feature.href}
            style={{
              background: 'rgba(30, 37, 65, 0.6)',
              borderRadius: '16px',
              padding: '30px',
              textAlign: 'center',
              transition: 'transform 0.3s, box-shadow 0.3s',
              border: `2px solid ${feature.color}`,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textDecoration: 'none',
              display: 'block',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)'
              e.currentTarget.style.boxShadow = '0 8px 15px rgba(0,0,0,0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{
              fontSize: '3rem',
              marginBottom: '15px',
              color: feature.color
            }}>
              {feature.icon}
            </div>
            <h3 style={{
              color: feature.color,
              marginBottom: '10px',
              fontSize: '1.2rem'
            }}>
              {feature.title}
            </h3>
            <p style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.9rem'
            }}>
              {feature.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  )
}
