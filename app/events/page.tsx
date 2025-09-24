'use client'
import { useState, useEffect } from 'react'

type EventAlarm = {
  id: string
  name: string
  type: string
  dateTime: string
  location: string
  notes: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH'
  notificationMinutes: number[]
}

export default function EventAlarmsPage() {
  const [alarms, setAlarms] = useState<EventAlarm[]>([])
  const [newAlarm, setNewAlarm] = useState<Partial<EventAlarm>>({
    name: '',
    type: 'SCRUTINEERING',
    dateTime: '',
    location: '',
    notes: '',
    priority: 'MEDIUM',
    notificationMinutes: [30, 15]
  })

  const eventTypes = [
    'SCRUTINEERING',
    'DOCUMENTATION_CHECK',
    'TEAM_BRIEFING',
    'RALLY_START',
    'SERVICE_PARK_SETUP',
    'RECCE',
    'SHAKEDOWN',
    'PODIUM_CEREMONY',
    'CUSTOM'
  ]

  useEffect(() => {
    const savedAlarms = localStorage.getItem('rallyEventAlarms')
    if (savedAlarms) {
      setAlarms(JSON.parse(savedAlarms))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('rallyEventAlarms', JSON.stringify(alarms))
  }, [alarms])

  const addAlarm = () => {
    if (!newAlarm.name || !newAlarm.dateTime) {
      alert('Please fill in name and date/time')
      return
    }

    const alarm: EventAlarm = {
      id: Date.now().toString(),
      ...newAlarm as EventAlarm
    }

    setAlarms([...alarms, alarm])
    setNewAlarm({
      name: '',
      type: 'SCRUTINEERING',
      dateTime: '',
      location: '',
      notes: '',
      priority: 'MEDIUM',
      notificationMinutes: [30, 15]
    })
  }

  const deleteAlarm = (id: string) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id))
  }

  const getUpcomingAlarms = () => {
    const now = new Date()
    return alarms
      .filter(alarm => new Date(alarm.dateTime) > now)
      .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime())
  }

  const getPastAlarms = () => {
    const now = new Date()
    return alarms
      .filter(alarm => new Date(alarm.dateTime) <= now)
      .sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime())
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e2541 0%, #2d3561 50%, #3a4a7a 100%)',
      padding: '20px',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <a href="/" style={{ 
          color: '#78dbff', 
          textDecoration: 'none',
          fontSize: '1.1rem'
        }}>
          ← Back to Home
        </a>
      </div>

      <h1 style={{ 
        color: '#feca57', 
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        ⏰ Event Alarms & Rally Schedule
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '30px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Create Alarm Form */}
        <div style={{
          background: 'rgba(30, 37, 65, 0.6)',
          borderRadius: '16px',
          padding: '30px',
          border: '2px solid #feca57'
        }}>
          <h2 style={{ color: '#feca57', marginBottom: '20px' }}>
            Create New Event Alarm
          </h2>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#fff' }}>
              Event Name *
            </label>
            <input
              type="text"
              value={newAlarm.name || ''}
              onChange={(e) => setNewAlarm({...newAlarm, name: e.target.value})}
              placeholder="e.g., Scrutineering Session A"
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#fff' }}>
              Event Type
            </label>
            <select
              value={newAlarm.type || 'SCRUTINEERING'}
              onChange={(e) => setNewAlarm({...newAlarm, type: e.target.value})}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
            >
              {eventTypes.map(type => (
                <option key={type} value={type} style={{ background: '#2d3561' }}>
                  {type.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#fff' }}>
              Date & Time *
            </label>
            <input
              type="datetime-local"
              value={newAlarm.dateTime || ''}
              onChange={(e) => setNewAlarm({...newAlarm, dateTime: e.target.value})}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#fff' }}>
              Location
            </label>
            <input
              type="text"
              value={newAlarm.location || ''}
              onChange={(e) => setNewAlarm({...newAlarm, location: e.target.value})}
              placeholder="e.g., Service Park Area A"
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#fff' }}>
              Priority
            </label>
            <select
              value={newAlarm.priority || 'MEDIUM'}
              onChange={(e) => setNewAlarm({...newAlarm, priority: e.target.value as 'LOW' | 'MEDIUM' | 'HIGH'})}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
            >
              <option value="LOW" style={{ background: '#2d3561' }}>Low Priority</option>
              <option value="MEDIUM" style={{ background: '#2d3561' }}>Medium Priority</option>
              <option value="HIGH" style={{ background: '#2d3561' }}>High Priority</option>
            </select>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#fff' }}>
              Notes
            </label>
            <textarea
              value={newAlarm.notes || ''}
              onChange={(e) => setNewAlarm({...newAlarm, notes: e.target.value})}
              placeholder="Additional notes or instructions..."
              rows={3}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                resize: 'vertical'
              }}
            />
          </div>

          <button
            onClick={addAlarm}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: 'none',
              background: '#feca57',
              color: '#1e2541',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Create Event Alarm
          </button>
        </div>

        {/* Alarms List */}
        <div style={{
          background: 'rgba(30, 37, 65, 0.6)',
          borderRadius: '16px',
          padding: '30px',
          border: '2px solid #ff77c6'
        }}>
          <h2 style={{ color: '#ff77c6', marginBottom: '20px' }}>
            Scheduled Events ({alarms.length})
          </h2>

          {/* Upcoming Events */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: '#00ff88', marginBottom: '15px' }}>
              📅 Upcoming Events ({getUpcomingAlarms().length})
            </h3>
            {getUpcomingAlarms().length === 0 ? (
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                No upcoming events scheduled
              </p>
            ) : (
              getUpcomingAlarms().map(alarm => (
                <div
                  key={alarm.id}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '12px',
                    padding: '15px',
                    marginBottom: '10px',
                    border: `2px solid ${
                      alarm.priority === 'HIGH' ? '#ff3366' :
                      alarm.priority === 'MEDIUM' ? '#feca57' : '#00ff88'
                    }`
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px'
                  }}>
                    <h4 style={{ color: '#ff77c6', margin: 0 }}>
                      {alarm.name}
                    </h4>
                    <button
                      onClick={() => deleteAlarm(alarm.id)}
                      style={{
                        background: '#ff3366',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '5px 10px',
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                      }}
                    >
                      Delete
                    </button>
                  </div>

                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Type:</strong> {alarm.type.replace(/_/g, ' ')}
                    </p>
                    <p style={{ margin: '5px 0' }}>
                      <strong>Date/Time:</strong> {new Date(alarm.dateTime).toLocaleString()}
                    </p>
                    {alarm.location && (
                      <p style={{ margin: '5px 0' }}>
                        <strong>Location:</strong> {alarm.location}
                      </p>
                    )}
                    {alarm.notes && (
                      <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '8px',
                        padding: '10px',
                        marginTop: '10px'
                      }}>
                        <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)' }}>
                          {alarm.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Past Events */}
          {getPastAlarms().length > 0 && (
            <div>
              <h3 style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '15px' }}>
                📋 Past Events ({getPastAlarms().length})
              </h3>
              {getPastAlarms().slice(0, 3).map(alarm => (
                <div
                  key={alarm.id}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    borderRadius: '8px',
                    padding: '10px',
                    marginBottom: '8px',
                    opacity: 0.6
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{ color: 'rgba(255,255,255,0.7)' }}>
                      {alarm.name}
                    </span>
                    <span style={{ 
                      color: 'rgba(255,255,255,0.5)', 
                      fontSize: '0.8rem' 
                    }}>
                      {new Date(alarm.dateTime).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
