import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const patientId = localStorage.getItem('userId');
    if (!patientId) {
      console.error('User not logged in');
      return;
    }
    
    API.get(`/appointment/mine/${patientId}`)
      .then(res => setAppointments(res.data))
      .catch(err => {
        console.error('Error fetching appointments:', err);
      });
  }, []);

  // Cancel appointment functionality removed as per requirements

  return (
    <div className="container">
      <h2 className="title">📋 My Appointments</h2>
      
      {appointments.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
          <p>You don't have any appointments scheduled.</p>
          <a href="/book" style={{ display: 'inline-block', marginTop: '10px', padding: '8px 16px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Book an Appointment</a>
        </div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {appointments.map(a => (
            <li key={a._id} style={{ marginBottom: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
              <div>
                <p style={{ margin: '0 0 5px 0' }}>
                  <strong>📅 Date:</strong> {a.date} at <strong>⏰ {a.time}</strong>
                </p>
                <p style={{ margin: '0 0 5px 0' }}>
                  <strong>👨‍⚕️ Doctor:</strong> {a.doctor?.name} {a.doctor?.speciality ? `(${a.doctor.speciality})` : ''}
                </p>
                <p style={{ margin: '0 0 5px 0' }}>
                  <strong>🏥 Clinic:</strong> {a.clinic?.name}
                </p>
                {/* Cancel button removed as per requirements */}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
