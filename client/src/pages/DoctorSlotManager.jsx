import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function DoctorSlotManager() {
  const [slots, setSlots] = useState([]);
  const [date, setDate] = useState('');
  const [timeInput, setTimeInput] = useState('');
  const [doctorInfo, setDoctorInfo] = useState({ name: '', speciality: '' });
  const [speciality, setSpeciality] = useState('');
  const doctorId = localStorage.getItem('userId');
  const navigate = useNavigate();

  useEffect(() => {
    if (!doctorId) return;
    
    // Fetch doctor slots
    axios.get(`/api/doctor/slots/${doctorId}`)
      .then(res => setSlots(res.data))
      .catch(err => console.error('Error loading slots:', err));
    
    // Fetch doctor info including speciality
    axios.get(`/api/admin/doctors/${doctorId}`)
      .then(res => {
        setDoctorInfo(res.data);
        setSpeciality(res.data.speciality || '');
      })
      .catch(err => console.error('Error loading doctor info:', err));
  }, [doctorId]);

  const addSlot = () => {
    if (!date || !timeInput) return alert('Enter both date and time');

    // Optional: Convert 24h time to 12h AM/PM format if your backend expects it
    const formattedTime = new Date(`1970-01-01T${timeInput}:00`).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    axios.post('/api/doctor/slots', {
      doctor: doctorId,
      date,
      slots: [formattedTime], // Send in formatted 12h format
    })
    .then(res => {
      alert('Slot added successfully!');
      setTimeInput('');
      return axios.get(`/api/doctor/slots/${doctorId}`);
    })
    .then(res => setSlots(res.data))
    .catch(err => {
      console.error('Error adding slot:', err);
      alert('Failed to add slot');
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('userId');
    navigate('/');
  };

  const updateSpeciality = () => {
    if (!speciality.trim()) {
      alert('Please enter a speciality');
      return;
    }

    axios.put(`/api/admin/doctors/${doctorId}`, { speciality })
      .then(res => {
        alert('Speciality updated successfully!');
        setDoctorInfo({...doctorInfo, speciality});
      })
      .catch(err => {
        console.error('Error updating speciality:', err);
        alert('Failed to update speciality');
      });
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>🩺 Manage Slots</h2>
        <button onClick={handleLogout} style={{ background: 'red', color: 'white' }}>
          🚪 Logout
        </button>
      </div>

      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h3>👨‍⚕️ Your Profile</h3>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>🏥 Speciality</label>
          <div style={{ display: 'flex' }}>
            <input 
              type="text" 
              value={speciality} 
              onChange={e => setSpeciality(e.target.value)}
              placeholder="e.g., Dermatologist, Cardiologist"
              style={{ flex: 1, marginRight: '10px' }}
            />
            <button 
              onClick={updateSpeciality} 
              style={{ backgroundColor: '#28a745' }}
            >
              Update
            </button>
          </div>
          <p style={{ fontSize: '0.9em', color: '#6c757d', marginTop: '5px' }}>
            Current speciality: <strong>{doctorInfo.speciality || 'Not specified'}</strong>
          </p>
        </div>
      </div>

      <h3>📅 Manage Available Slots</h3>
      <label>📆 Date</label>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />

      <label>⏰ Time Slot</label>
      <input
        type="time"
        value={timeInput}
        onChange={e => setTimeInput(e.target.value)}
      />

      <button onClick={addSlot} style={{ marginTop: '10px' }}>➕ Add Slot</button>

      <h3>📋 Your Slots</h3>
      {slots.length === 0 ? (
        <p>No slots found.</p>
      ) : (
        <ul>
          {slots.map((slot, index) => (
            <li key={index}>
              📅 <strong>{slot.date}</strong>: {slot.times?.join(', ') || slot.slots?.join(', ')}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
