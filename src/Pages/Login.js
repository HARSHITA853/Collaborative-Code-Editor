import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigator = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = credentials;

    if (!email || !password) {
      toast.error('Email and password are required');
      return;
    }

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (result.success === true) {
        toast.success('Successfully logged in');
        localStorage.setItem("authtoken", result.authtoken);
        localStorage.setItem("username", result.username);
        navigator("/create-room");
      } else {
        toast.error(result.message || "Email or password is wrong");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Server error, please try again later");
    }
  };

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className='login'>
      <form onSubmit={handleSubmit}>
        <h1>Login to your account</h1>
        <input
          type="email"
          placeholder="Email address"
          name="email"
          value={credentials.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={credentials.password}
          onChange={handleChange}
          required
        />
        <button type="submit" className='loginBtn'>Login</button>
        <div className="forsignup">
          <p>Don't have an account?</p>
          <Link to="/sign-up">Create account</Link>
        </div>
      </form>
    </div>
  );
}
