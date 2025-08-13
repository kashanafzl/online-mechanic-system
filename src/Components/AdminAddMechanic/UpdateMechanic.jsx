import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Update.css';

export default function UpdateMechanic() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    experience: '',
    workshop: '',
    rating: '',
    location: '',
    image: '',
    type: ''
  });

  useEffect(() => {
    const fetchMechanic = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/v1/mechanic/${id}`, {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          }
        });
        const data = await res.json();
        if (data.success) {
          setFormData(data.data);
        } else {
          alert('Mechanic not found.');
        }
      } catch (err) {
        console.error('Error fetching mechanic:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMechanic();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:3000/api/v1/mechanic/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(result.message || 'Failed to update mechanic.');
        return;
      }

      alert('Mechanic Updated Successfully!');
      setTimeout(() => {
        navigate('/admindashboard/allmechanics');
      }, 1500);
    } catch (error) {
      console.error('Error:', error);
      alert('Server error. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="admin-form-container">
        <h2>Loading mechanic details...</h2>
      </div>
    );
  }

  return (
    <div className="admin-form-container">
      <h2>Update Mechanic</h2>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />

        <label>Category (Car/Bike)</label>
        <input type="text" name="category" value={formData.category} onChange={handleChange} />

        <label>Experience</label>
        <input type="text" name="experience" value={formData.experience} onChange={handleChange} />

        <label>Workshop</label>
        <input type="text" name="workshop" value={formData.workshop} onChange={handleChange} />

        <label>Rating (⭐⭐⭐ etc)</label>
        <input type="text" name="rating" value={formData.rating} onChange={handleChange} />

        <label>Location</label>
        <input type="text" name="location" value={formData.location} onChange={handleChange} />

        <label>Image URL (optional)</label>
        <input type="text" name="image" value={formData.image} onChange={handleChange} />

        <label>Type (Old/New)</label>
        <input type="text" name="type" value={formData.type} onChange={handleChange} />

        <button type="submit">Update Mechanic</button>
      </form>
    </div>
  );
}
