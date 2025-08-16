import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

const host = process.env.REACT_APP_API_URL; // make sure your .env has this

export default function Register() {
  const [credentials, setCredentials] = useState({
    username: "",
    email: "",
    password: "",
    cPassword: ""
  });

  const navigator = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { username, email, password, cPassword } = credentials;

    if (!username || !email || !password || !cPassword) {
      toast.error("All fields are mandatory");
      return;
    }

    if (password.length !== 8) {
      toast.error("Password must be 8 characters long");
      return;
    }

    if (password !== cPassword) {
      toast.error("Password and confirm password do not match");
      return;
    }

    try {
      const response = await fetch(`${host}/api/auth/adduser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
      });

      const result = await response.json();

      if (result.success === true) {
        toast.success('Successfully created the account');
        navigator("/login");
      } else {
        toast.error(result.message || "Something went wrong, please try again");
      }
    } catch (err) {
      console.error("Error during signup:", err);
      toast.error("Server error, please try again later");
    }
  };

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className='register'>
      <h1>Create an Account</h1>
      <div className="formClass">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder='Username'
            name='username'
            value={credentials.username}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            placeholder='Email address'
            name='email'
            value={credentials.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            placeholder='Password'
            name='password'
            value={credentials.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            placeholder='Confirm Password'
            name='cPassword'
            value={credentials.cPassword}
            onChange={handleChange}
            required
          />
          <button type="submit">+ Create Account</button>
          <p>
            Have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
