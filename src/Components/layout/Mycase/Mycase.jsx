import React, { useEffect, useState } from 'react';
import './Mycase.css';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function Mycase() {
  const [location, setLocation] = useState(null);
  const [vehicleType, setVehicleType] = useState('all');
  const [loading, setLoading] = useState(true);

  const mechanicList = [
    {
      id: 1,
      name: "AutoFix Car Workshop",
      type: "car",
      distance: "2.1 km",
      address: "Street 12, Near Mall Road",
      phone: "+923001234567",
      coords: [33.5883, 71.4421],
    },
    {
      id: 2,
      name: "Rapid Bike Garage",
      type: "bike",
      distance: "1.5 km",
      address: "Sector C, Downtown",
      phone: "+923001112222",
      coords: [33.5895, 71.4405],
    },
    {
      id: 3,
      name: "City Auto Experts",
      type: "car",
      distance: "3.4 km",
      address: "Opposite Kohat Mart",
      phone: "+923004445555",
      coords: [33.5921, 71.4453],
    },
    {
      id: 4,
      name: "Wheels & Gears Bike Service",
      type: "bike",
      distance: "0.9 km",
      address: "Main Saddar Bazar",
      phone: "+923006667777",
      coords: [33.5875, 71.4430],
    },
  ];

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation([latitude, longitude]);
        setLoading(false);
      },
      (err) => {
        console.error("Location error:", err);
        setLoading(false);
      }
    );
  }, []);

  const filteredMechanics =
    vehicleType === 'all'
      ? mechanicList
      : mechanicList.filter((m) => m.type === vehicleType);

  return (
    <div className="mycase-container">
      <h2 className="mycase-heading">🔧 Nearby Mechanics</h2>

      {loading ? (
        <p>Loading your location...</p>
      ) : (
        <>
          <div className="filter-dropdown">
            <label>
              Filter by vehicle type:{' '}
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value="all">All</option>
                <option value="car">Car</option>
                <option value="bike">Bike</option>
              </select>
            </label>
          </div>

          {filteredMechanics.length === 0 ? (
            <p>No mechanics found for selected type.</p>
          ) : (
            filteredMechanics.map((m) => (
              <div key={m.id} className="case-card">
                <div className="case-header">
                  <h3>{m.name}</h3>
                  <span className="status resolved">{m.type.toUpperCase()}</span>
                </div>
                <p className="case-date">📍 {m.address}</p>
                <p className="case-description">🚗 Distance: {m.distance}</p>

                {/* 🔹 Map for this mechanic */}
                <div className="mini-map">
                  <MapContainer
                    center={m.coords}
                    zoom={16}
                    scrollWheelZoom={false}
                    dragging={false}
                    zoomControl={false}
                    doubleClickZoom={false}
                    style={{ height: '200px', width: '100%' }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution="&copy; OpenStreetMap"
                    />
                    <Marker position={m.coords}>
                      <Popup>
                        <strong>{m.name}</strong><br />
                        {m.address}
                      </Popup>
                    </Marker>
                  </MapContainer>
                </div>

                <div className="contact-buttons">
                  <a href={`tel:${m.phone}`} className="contact-btn call">📞 Call Now</a>
                  <a
                    href={`https://wa.me/${m.phone.replace('+', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-btn whatsapp"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}
