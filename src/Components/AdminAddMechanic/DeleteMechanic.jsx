import React, { useState } from 'react';
import './DeleteMechanic.css';

export default function DeleteMechanic() {
  const [id, setId] = useState('');

  const handleDelete = async () => {
    if (!id.trim()) {
      alert('Please enter mechanic ID');
      return;
    }

    try {
      const res = await fetch(`http://localhost:3000/api/v1/mechanic/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        alert('Mechanic deleted successfully');
        setId('');
      } else {
        alert(data.message || 'Failed to delete');
      }
    } catch (err) {
      console.error('Error:', err.message);
      alert('Server error');
    }
  };

  return (
    <div className="delete-mechanic-container">
      <h2>Delete Mechanic</h2>
      <input
        type="text"
        placeholder="Enter Mechanic ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
