import React, { useState, useEffect } from 'react';
import './Topmechinal.css';
import { FaWrench, FaStar } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icon in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Sample mechanic data with lat/lng
const mechanics = [
  {
    name: 'Ahmed Khan',
    location: 'Lahore, Pakistan',
    experience: '5 years',
    rating: 4.8,
    lat: 31.5497,
    lng: 74.3436,
    contact: '0301-1234567',
    type: 'Auto Electrician',
  },
  {
    name: 'Zain Ali',
    location: 'Karachi, Pakistan',
    experience: '3 years',
    rating: 4.5,
    lat: 24.8607,
    lng: 67.0011,
    contact: '0322-9876543',
    type: 'Engine Specialist',
  },
  {
    name: 'Fatima Noor',
    location: 'Islamabad, Pakistan',
    experience: '7 years',
    rating: 4.9,
    lat: 33.6844,
    lng: 73.0479,
    contact: '0314-5551122',
    type: 'Body Work Expert',
  },
  {
    name: 'Usman Tariq',
    location: 'Multan, Pakistan',
    experience: '4 years',
    rating: 4.7,
    lat: 30.1575,
    lng: 71.5249,
    contact: '0345-9988776',
    type: 'Suspension Specialist',
  },
];

const defaultCenter = [30.1575, 71.5249]; // Multan as default

export default function TopMechinal() {
  const [userCoords, setUserCoords] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserCoords([latitude, longitude]);
      },
      (err) => {
        console.warn('Geolocation not allowed', err);
      }
    );
  }, []);

  return (
    <div className="top-mech-container">
      <h2 className="top-mech-title">Top Rated Mechanics</h2>
      <p className="top-mech-subtitle">
        Find trusted professionals with top customer satisfaction and experience.
      </p>

      {/* Cards Grid */}
      <div className="top-mech-grid">
        {mechanics.map((mech, index) => (
          <div className="mech-card" key={index}>
            <h3 className="mech-name">
              <FaWrench /> {mech.name}
            </h3>
            <p><strong>Location:</strong> {mech.location}</p>
            <p><strong>Experience:</strong> {mech.experience}</p>
            <div className="rating">
              <strong>Rating:</strong>
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} color={i < Math.round(mech.rating) ? '#f1c40f' : '#ccc'} />
              ))}
              <span> ({mech.rating})</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Map */}
      <div className="map-section">
        <h3>Mechanics Location Map</h3>
        <MapContainer
          center={userCoords || defaultCenter}
          zoom={6}
          scrollWheelZoom={false}
          style={{ height: '400px', width: '100%', borderRadius: '10px', marginTop: '20px' }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {mechanics.map((mech, index) => (
            <Marker key={index} position={[mech.lat, mech.lng]}>
              <Popup>
                <strong>{mech.name}</strong><br />
                {mech.type}<br />
                {mech.location}<br />
                Contact: {mech.contact}
              </Popup>
            </Marker>
          ))}
          {userCoords && (
            <Marker position={userCoords}>
              <Popup>
                <strong>You are here</strong>
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
}
