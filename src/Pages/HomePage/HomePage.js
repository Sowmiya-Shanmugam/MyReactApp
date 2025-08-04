import React from 'react';
import welcomeImg from '../../Assets/welcome.png';

const Homepage = () => {
  return (
    <div>
      <h1>Welcome to Student Management System</h1>
      <img src={welcomeImg} alt="Welcome" style={{ width: '500px',height:"500px" }} />
    </div>
  );
};

export default Homepage;