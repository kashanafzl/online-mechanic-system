import React, { useState } from 'react';
import './AdminAddMechanic.css';

export default function AdminAddMechanic() {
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, category, experience, workshop, rating, location, type } = formData;

    if (!name || !category || !experience || !workshop || !rating || !location || !type) {
      alert('Please fill all required fields.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/v1/mechanic/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // include cookies if needed
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(result.message || 'Failed to add mechanic.');
        return;
      }

      alert('Mechanic Added Successfully!');
      setFormData({
        name: '',
        category: '',
        experience: '',
        workshop: '',
        rating: '',
        location: '',
        image: '',
        type: ''
      });
    } catch (error) {
      console.error('Error:', error);
      alert('Server error. Please try again.');
    }
  };

  return (
    <div className="admin-form-container">
      <h2>Add Mechanic</h2>
      <form className="admin-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input type="text" name="category" placeholder="Category (Car/Bike)" value={formData.category} onChange={handleChange} />
        <input type="text" name="experience" placeholder="Experience" value={formData.experience} onChange={handleChange} />
        <input type="text" name="workshop" placeholder="Workshop" value={formData.workshop} onChange={handleChange} />
        <input type="text" name="rating" placeholder="Rating (⭐⭐⭐ etc)" value={formData.rating} onChange={handleChange} />
        <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
        <input type="text" name="image" placeholder="Image URL (optional)" value={formData.image} onChange={handleChange} />
        <input type="text" name="type" placeholder="Type (Old/New)" value={formData.type} onChange={handleChange} />
        <button type="submit">Add Mechanic</button>
      </form>
    </div>
  );
}
