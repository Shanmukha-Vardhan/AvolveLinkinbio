import React from 'react';
import './Profile.css';

const Profile = ({ name, bio, image }) => {
  return (
    <div className="profile-container">
      <div className="avatar-wrapper">
        <img src={image} alt={name} className="avatar" />
        <div className="status-indicator"></div>
      </div>
      <h1 className="profile-name">{name}</h1>
      <p className="profile-bio">{bio}</p>
    </div>
  );
};

export default Profile;
