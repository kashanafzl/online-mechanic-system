// Dashboard.js
import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'react-toastify/dist/ReactToastify.css';
import 'leaflet/dist/leaflet.css';
import './Dashboard.css';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function SetViewOnUser({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView(coords, 14);
  }, [coords, map]);
  return null;
}

export default function Dashboard() {
  const [formData, setFormData] = useState({
    userName: '',
    phone: '',
    vehicleType: '',
    issueDescription: '',
    location: '',
    urgency: 'Medium',
  });

  const [userCoords, setUserCoords] = useState(null);
  const [searchType, setSearchType] = useState('All');
  const [searchLocation, setSearchLocation] = useState('');

  const mechanicData = [
    { id: 1, name: 'FastFix Auto', type: 'Car', lat: 40.73, lng: -73.93, contact: '123-456-7890' },
    { id: 2, name: 'BikePro Repair', type: 'Bike', lat: 40.732, lng: -73.938, contact: '987-654-3210' },
    { id: 3, name: 'Urban Auto Care', type: 'Car', lat: 40.728, lng: -73.94, contact: '555-123-4567' },
  ];

  const filteredMechanics = searchType === 'All'
    ? mechanicData
    : mechanicData.filter((m) => m.type === searchType);

  useEffect(() => {
    if (!localStorage.getItem('mechanicRequests')) {
      localStorage.setItem('mechanicRequests', JSON.stringify([]));
    }
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserCoords([pos.coords.latitude, pos.coords.longitude]),
        () => {
          toast.warning("Could not get your location. Default location used.");
        }
      );
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'vehicleType') setSearchType(value || 'All');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { userName, phone, vehicleType, issueDescription, location } = formData;

    if (!userName || !phone || !vehicleType || !issueDescription || !location) {
      toast.error('Please fill in all fields!', { position: 'top-center' });
      return;
    }

    const prevRequests = JSON.parse(localStorage.getItem('mechanicRequests')) || [];
    const newRequest = { ...formData, id: Date.now(), status: 'Pending' };
    localStorage.setItem('mechanicRequests', JSON.stringify([...prevRequests, newRequest]));

    toast.success('Your request was submitted! Our team will contact you shortly.', {
      position: 'top-center',
    });

    setFormData({
      userName: '',
      phone: '',
      vehicleType: '',
      issueDescription: '',
      location: '',
      urgency: 'Medium',
    });
  };

  const handleSearchLocation = async () => {
    if (!searchLocation) {
      toast.error('Please enter a location name.', { position: 'top-center' });
      return;
    }

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchLocation)}`
      );
      const data = await res.json();
      if (data.length > 0) {
        const { lat, lon } = data[0];
        setUserCoords([parseFloat(lat), parseFloat(lon)]);
        toast.success('Location found!', { position: 'top-center' });
      } else {
        toast.error('No results found.', { position: 'top-center' });
      }
    } catch (err) {
      toast.error('Error searching for location.', { position: 'top-center' });
    }
  };

  const defaultCenter = [40.73, -73.935];

  return (
    <>
      <ToastContainer />
      <div className="form-wrapper">
        <div className="form-container">
          <h2>🚗 Mechanic Help Request Form</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name="userName" placeholder="Your Name" value={formData.userName} onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
            <select name="vehicleType" value={formData.vehicleType} onChange={handleChange}>
              <option value="">-- Select Vehicle Type --</option>
              <option value="Car">Car</option>
              <option value="Bike">Bike</option>
            </select>
            <textarea name="issueDescription" placeholder="Describe your issue" value={formData.issueDescription} onChange={handleChange} />
            <input type="text" name="location" placeholder="Your Location" value={formData.location} onChange={handleChange} />
            <select name="urgency" value={formData.urgency} onChange={handleChange}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <button type="submit">Submit Request</button>
          </form>
        </div>
      </div>

      <div className="filter-box">
        <label>Filter By Vehicle: </label>
        <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
          <option value="All">All</option>
          <option value="Car">Car</option>
          <option value="Bike">Bike</option>
        </select>
        <input
          type="text"
          placeholder="Search City"
          value={searchLocation}
          onChange={(e) => setSearchLocation(e.target.value)}
        />
        <button onClick={handleSearchLocation}>Search</button>
      </div>

      <div className="map-wrapper">
        <h3>Available Mechanics Nearby</h3>
        <MapContainer center={userCoords || defaultCenter} zoom={13} scrollWheelZoom={false} style={{ height: 400 }}>
          <SetViewOnUser coords={userCoords} />
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {filteredMechanics.map((mech) => (
            <Marker key={mech.id} position={[mech.lat, mech.lng]}>
              <Popup>
                <strong>{mech.name}</strong><br />
                Type: {mech.type}<br />
                Contact: {mech.contact}
              </Popup>
            </Marker>
          ))}
          {userCoords && (
            <Marker position={userCoords}>
              <Popup>You are here</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </>
  );
}
