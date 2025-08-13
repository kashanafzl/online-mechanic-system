import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './SingleMechanic.css';

export default function SingleMechanic() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mechanic, setMechanic] = useState(null);
  const role = localStorage.getItem('role');

  useEffect(() => {
    const fetchMechanic = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/v1/mechanic/${id}`, {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await res.json();
        if (data.success) {
          setMechanic(data.data);
        } else {
          alert(data.message);
        }
      } catch (err) {
        console.error('Error fetching mechanic:', err.message);
      }
    };

    fetchMechanic();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this mechanic?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3000/api/v1/mechanic/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) {
        alert('Mechanic deleted successfully');
        setTimeout(() => {
          navigate('/dashboard/seemechinal');
        }, 2000);
      } else {
        alert('Failed to delete');
      }
    } catch (error) {
      console.error('Delete error:', error.message);
    }
  };

  const handleEdit = () => {
    navigate(`/dashboard/update-mechanic/${id}`);
  };

  if (!mechanic) return <p>Loading mechanic details...</p>;

  return (
    <div className="single-mechanic-container">
      {mechanic.image && (
        <img
          src={mechanic.image}
          alt={mechanic.name}
          className="mechanic-image"
        />
      )}

      <h2 className="mechanic-name">{mechanic.name}</h2>
      <div className="mechanic-underline"></div>

      <p><strong>Category:</strong> {mechanic.category}</p>
      <p><strong>Experience:</strong> {mechanic.experience}</p>
      <p><strong>Workshop:</strong> {mechanic.workshop}</p>
      <p><strong>Rating:</strong> {mechanic.rating}</p>
      <p><strong>Location:</strong> {mechanic.location}</p>
      <p><strong>Type:</strong> {mechanic.type}</p>

      {role === 'admin' && (
        <div className="admin-buttons">
          <button onClick={handleEdit} className="edit-btn">Edit</button>
          <button onClick={handleDelete} className="delete-btn">Delete</button>
        </div>
      )}
    </div>
  );
}
