import React, { useState } from 'react';
import './App.css'; // Assume you have some basic styling here

const API_URL = 'http://localhost:3000/api/register'; // Backend API endpoint

function GoodMorningWebpage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Registering...');
    setIsError(false);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // Data passed to the backend
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Success case (e.g., HTTP 201 Created)
        setMessage(`Submission successful! Server says: "${data.message}"`);
        setFormData({ name: '', phone: '', email: '' }); // Clear form
      } else {
        // Handle server errors (e.g., HTTP 409 Conflict)
        setIsError(true);
        setMessage(`Error: ${data.message || 'Submission failed.'}`);
      }
    } catch (error) {
      // Handle network errors
      setIsError(true);
      setMessage('Network error. Could not reach the server.');
      console.error('Submission error:', error);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Welcome to The Tann Mann Foundation</h1>
        <p>Please register by providing your details below.</p>
      </header>

      <form className="submission-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <button type="submit" className="submit-button">Register</button>
      </form>

      {message && (
        <div className={`message ${isError ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default GoodMorningWebpage;