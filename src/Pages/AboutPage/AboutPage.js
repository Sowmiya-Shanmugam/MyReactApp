import React, { useState } from 'react';

const Aboutpage = ({ onAddStudent }) => {
  const [student, setStudent] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!student.name.trim()) {
      newErrors.name = 'Name is required';
    }

    const phonePattern = /^[6-9]\d{9}$/;
    if (!phonePattern.test(student.phone)) {
      newErrors.phone = 'Phone number must be 10 digits and start with 6-9';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(student.email)) {
      newErrors.email = 'Invalid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAddStudent(student);
      setStudent({ name: '', phone: '', email: '' });
      setErrors({});
    }
  };

  return (
    <div>
      <h2>Register Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <div style={{ color: 'red' }}>{errors.name}</div>

        <input
          type="text"
          name="phone"
          value={student.phone}
          onChange={handleChange}
          placeholder="Phone"
        />
        <div style={{ color: 'red' }}>{errors.phone}</div>

        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <div style={{ color: 'red' }}>{errors.email}</div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Aboutpage;