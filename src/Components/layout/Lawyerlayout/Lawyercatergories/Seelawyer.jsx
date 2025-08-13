import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Seelawyer.css'; // Renamed for clarity

import man1 from '../../../../Asserts/Img/m1.jpeg';
import man2 from '../../../../Asserts/Img/m2.jpeg';

const categories = ['All', 'Car', 'Bike', 'Truck', 'Old', 'New'];

export default function Seelawyer() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [mechanics, setMechanics] = useState([]); // Ensures mechanics is always an array
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMechanics = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/v1/mechanic', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setMechanics(data.data);
        } else {
          console.error('Failed to fetch mechanics:', data.message);
          setMechanics([]); // Fail-safe: set to empty array
        }
      } catch (err) {
        console.error('API Error:', err.message);
        setMechanics([]); // In case of error
      }
    };

    fetchMechanics();
  }, []);

  const filteredMechanics = mechanics.filter((m) => {
    if (selectedCategory === 'All') return true;
    return (
      m.category?.toLowerCase() === selectedCategory.toLowerCase() ||
      m.type?.toLowerCase() === selectedCategory.toLowerCase()
    );
  });

  const viewMechanic = (id) => {
    navigate(`/mechanicprofile/${id}`);
  };

  return (
    <div className="client-container">
      <h2 className="title">Find Nearby Mechanics</h2>

      <div className="category-list">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? 'active' : ''}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mechanic-grid">
        {filteredMechanics.length > 0 ? (
          filteredMechanics.map((mech) => (
            <div className="mechanic-card" key={mech._id}>
              <img
                src={mech.image || man1}
                alt={mech.name}
                onError={(e) => {
                  e.target.src = man2;
                }}
              />
              <h3>{mech.name}</h3>
              <p><strong>{mech.category}</strong> Mechanic</p>
              <p>{mech.experience} Experience</p>
              <p>Workshop: {mech.workshop}</p>
              <p className="location">📍 {mech.location}</p>
              <p className="rating">⭐ {mech.rating}</p>
              <button onClick={() => viewMechanic(mech._id)} className="view-btn">
                View Profile
              </button>
            </div>
          ))
        ) : (
          <p>No mechanics found for selected category.</p>
        )}
      </div>
    </div>
  );
}
