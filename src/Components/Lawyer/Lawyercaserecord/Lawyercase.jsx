import React, { useEffect, useState } from 'react';
import './Lawyercase.css'; // reuse the same CSS file

export default function MechanicCaseRecord() {
  const [mechanicCases, setMechanicCases] = useState([]);

  useEffect(() => {
    const storedCases = JSON.parse(localStorage.getItem('mechanicRequests')) || [];
    setMechanicCases(storedCases);
  }, []);

  return (
    <div className="case-record-container">
      <h2 className="case-record-title">🔧 Mechanic Service Records</h2>

      {mechanicCases.length === 0 ? (
        <p className="no-cases">No mechanic service records found.</p>
      ) : (
        <div className="case-record-list">
          {mechanicCases.map((c) => (
            <div key={c.id} className="record-card">
              <h3 className="record-client-name">{c.userName}</h3>
              <div className="record-info">
                <p><strong>Phone:</strong> {c.phone}</p>
                <p><strong>Vehicle Type:</strong> {c.vehicleType}</p>
                <p><strong>Location:</strong> {c.location}</p>
                <p><strong>Urgency:</strong> {c.urgency}</p>
                <p><strong>Issue:</strong> {c.issueDescription}</p>
                <p><strong>Status:</strong>
                  <span className={`status-tag ${c.status?.toLowerCase()}`}>
                    {c.status}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
