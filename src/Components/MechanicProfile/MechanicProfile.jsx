import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './MechanicProfile.css';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

import man1 from '../../Asserts/Img/m1.jpeg';
import man2 from '../../Asserts/Img/m2.jpeg';
import man3 from '../../Asserts/Img/m3.jpeg';

// Fix leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const mechanics = [
  {
    id: 0,
    name: 'Ali Mechanic',
    category: 'Car',
    experience: '10 Years',
    workshop: 'Ali Auto Workshop',
    rating: '⭐⭐⭐⭐⭐',
    location: 'Kohat',
    phone: '+92 300 1234567',
    image: man1,
    type: 'Old',
    lat: 33.589886,  // Sample coordinates
    lng: 71.441910,
  },
  {
    id: 1,
    name: 'Rashid Autos',
    category: 'Bike',
    experience: '4 Years',
    workshop: 'Rashid Bike Repair',
    rating: '⭐⭐⭐',
    location: 'Peshawar',
    phone: '+92 301 2345678',
    image: man2,
    type: 'New',
    lat: 34.0151,
    lng: 71.5249,
  },
  {
    id: 2,
    name: 'Zeeshan Trucks',
    category: 'Truck',
    experience: '12 Years',
    workshop: 'Zee Heavy Repairs',
    rating: '⭐⭐⭐⭐',
    location: 'Kohat',
    phone: '+92 302 3456789',
    image: man3,
    type: 'Old',
    lat: 33.5842,
    lng: 71.4432,
  },
  {
    id: 3,
    name: 'Hamza Garage',
    category: 'Car',
    experience: '2 Years',
    workshop: 'Hamza Auto Point',
    rating: '⭐⭐⭐',
    location: 'Hangu',
    phone: '+92 303 4567890',
    image: man1,
    type: 'New',
    lat: 33.5291,
    lng: 71.0689,
  }
];

export default function MechanicProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const mechanic = mechanics.find((m) => m.id === parseInt(id));

  const defaultCenter = [33.589, 71.442]; // fallback center

  if (!mechanic) return <p>Mechanic not found</p>;

  return (
    <div className="mechanic-profile-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="profile-card">
        <img src={mechanic.image} alt={mechanic.name} className="profile-img" />
        <h2>{mechanic.name}</h2>
        <p><strong>Category:</strong> {mechanic.category} Mechanic</p>
        <p><strong>Experience:</strong> {mechanic.experience}</p>
        <p><strong>Workshop:</strong> {mechanic.workshop}</p>
        <p><strong>Type:</strong> {mechanic.type}</p>
        <p><strong>Location:</strong> {mechanic.location}</p>
        <p><strong>Rating:</strong> {mechanic.rating}</p>
        <p><strong>Phone:</strong> <a href={`tel:${mechanic.phone}`}>{mechanic.phone}</a></p>

        <h3>📍 Location Map</h3>
        <div style={{ height: '300px', width: '100%', marginTop: '15px' }}>
          <MapContainer
            center={[mechanic.lat, mechanic.lng] || defaultCenter}
            zoom={14}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[mechanic.lat, mechanic.lng]}>
              <Popup>
                {mechanic.name} <br /> {mechanic.workshop}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
