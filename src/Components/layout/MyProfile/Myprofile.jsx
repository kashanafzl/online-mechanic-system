import React, { useEffect, useState } from 'react';
import './Myprofile.css';

export default function MechanicProfile() {
  const [profileData, setProfileData] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);

  // GET PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/v1/auth/profile', {
          method: 'GET',
          credentials: 'include',
        });

        const data = await res.json();
        if (data.success) {
          setProfileData(data.data.profile); 
        } else {
          console.error('Error:', data.message);
        }
      } catch (err) {
        console.error('Profile fetch error:', err);
      }
    };

    fetchProfile();
  }, []);

  // UPDATE PROFILE
  const handleSaveChanges = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/v1/auth/profile/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(profileData),
      });

      const data = await res.json();
      if (data.success) {
        alert('Profile updated successfully!');
      } else {
        alert('Failed to update: ' + data.message);
      }
    } catch (err) {
      console.error('Update error:', err);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
  };

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  return (
    <div className="new-profile-container">
      {/* Profile Card */}
      <div className="profile-card">
        <div className="avatar-section">
          <div className="avatar-box">
            {selectedImage ? (
              <img src={selectedImage} alt="avatar" className="avatar-img" />
            ) : (
              <div className="avatar-placeholder">Upload</div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="avatar-input"
            />
          </div>
          {selectedImage && (
            <button onClick={handleRemoveImage} className="remove-avatar-btn">
              Remove
            </button>
          )}
          <h3 className="username">AutoFix Garage</h3>
          <p className="user-role">Expert in Cars & Bikes</p>
        </div>
      </div>

      {/* Profile Form */}
      <div className="form-card">
        <h2>Edit Mechanic Profile</h2>

        <div className="field-row">
          <div className="form-field">
            <label>Phone</label>
            <input
              type="text"
              name="contactNumber"
              value={profileData.contactNumber || ''}
              onChange={handleChange}
              placeholder="0300xxxxxxx"
            />
          </div>
          <div className="form-field">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={profileData.location || ''}
              onChange={handleChange}
              placeholder="City, Area"
            />
          </div>
        </div>

        <div className="field-row">
          <div className="form-field">
            <label>Working Hours</label>
            <input
              type="text"
              name="workingHours"
              value={profileData.workingHours || ''}
              onChange={handleChange}
              placeholder="9 AM - 6 PM"
            />
          </div>
          <div className="form-field">
            <label>Certifications</label>
            <input
              type="text"
              name="certifications"
              value={profileData.certifications || ''}
              onChange={handleChange}
              placeholder="Certifications"
            />
          </div>
        </div>

        <div className="field-row">
          <div className="form-field">
            <label>Services Offered</label>
            <input
              type="text"
              name="services"
              value={profileData.services || ''}
              onChange={handleChange}
              placeholder="Oil Change, Engine Repair, etc."
            />
          </div>
        </div>

        <div className="update-btn-wrap">
          <button className="update-btn" onClick={handleSaveChanges}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
