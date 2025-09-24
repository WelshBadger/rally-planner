'use client'
import { useState, useEffect } from 'react'

type TeamMember = {
  id: string
  name: string
  role: string
  phone: string
  email: string
}

export default function TeamManagementPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [newMember, setNewMember] = useState<TeamMember>({
    id: '',
    name: '',
    role: '',
    phone: '',
    email: ''
  })

  useEffect(() => {
    // Load members from localStorage
    const savedMembers = localStorage.getItem('rallyTeamMembers')
    if (savedMembers) {
      setTeamMembers(JSON.parse(savedMembers))
    }
  }, [])

  useEffect(() => {
    // Save members to localStorage whenever the list changes
    localStorage.setItem('rallyTeamMembers', JSON.stringify(teamMembers))
  }, [teamMembers])

  const addTeamMember = () => {
    if (!newMember.name || !newMember.role) {
      alert('Name and Role are required!')
      return
    }

    const memberToAdd = {
      ...newMember,
      id: Date.now().toString()
    }

    setTeamMembers([...teamMembers, memberToAdd])
    
    // Reset form
    setNewMember({ id: '', name: '', role: '', phone: '', email: '' })
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e2541 0%, #2d3561 50%, #3a4a7a 100%)',
      padding: '20px',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ 
        color: '#ff77c6', 
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        Team Management
      </h1>

      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        background: 'rgba(30, 37, 65, 0.6)',
        padding: '20px',
        borderRadius: '12px'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Name *"
            value={newMember.name}
            onChange={(e) => setNewMember({...newMember, name: e.target.value})}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              border: 'none',
              borderRadius: '8px'
            }}
          />

          <select
            value={newMember.role}
            onChange={(e) => setNewMember({...newMember, role: e.target.value})}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              border: 'none',
              borderRadius: '8px'
            }}
          >
            <option value="">Select Role *</option>
            <option value="Driver">Driver</option>
            <option value="Co-Driver">Co-Driver</option>
            <option value="Mechanic">Mechanic</option>
            <option value="Team Manager">Team Manager</option>
          </select>

          <input
            type="tel"
            placeholder="Phone"
            value={newMember.phone}
            onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              border: 'none',
              borderRadius: '8px'
            }}
          />

          <input
            type="email"
            placeholder="Email"
            value={newMember.email}
            onChange={(e) => setNewMember({...newMember, email: e.target.value})}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              border: 'none',
              borderRadius: '8px'
            }}
          />

          <button
            onClick={addTeamMember}
            style={{
              width: '100%',
              padding: '12px',
              background: '#ff77c6',
              color: 'white',
              border: 'none',
              borderRadius: '8px'
            }}
          >
            Add Team Member
          </button>
        </div>

        <div>
          <h2 style={{ 
            color: '#00ff88', 
            textAlign: 'center',
            marginBottom: '15px'
          }}>
            Team Members ({teamMembers.length})
          </h2>

          {teamMembers.map(member => (
            <div 
              key={member.id}
              style={{
                background: 'rgba(255,255,255,0.05)',
                padding: '15px',
                marginBottom: '10px',
                borderRadius: '8px'
              }}
            >
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between' 
              }}>
                <strong style={{ color: '#ff77c6' }}>{member.name}</strong>
                <span style={{ 
                  background: '#00ff88', 
                  color: 'black',
                  padding: '5px 10px',
                  borderRadius: '4px'
                }}>
                  {member.role}
                </span>
              </div>
              {member.phone && <p>{member.phone}</p>}
              {member.email && <p>{member.email}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
