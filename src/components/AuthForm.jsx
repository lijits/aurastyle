import { useState } from 'react';
import aurImg from '../assets/aur.jpg';

export default function AuthForm({ onAuthSuccess }) {
  const [mode, setMode] = useState('login');

  // Login state
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginErrors, setLoginErrors] = useState({});

  // Register state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regErrors, setRegErrors] = useState({});

  const validateLogin = () => {
    const errs = {};
    if (!loginUsername.trim()) errs.username = 'Username is required.';
    if (!loginPassword.trim()) errs.password = 'Password is required.';
    setLoginErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!validateLogin()) return;

    const cleanUsername = loginUsername.trim();
    const isAdmin = cleanUsername.toLowerCase() === 'admin';

    if (typeof onAuthSuccess === 'function') {
      onAuthSuccess({
        name: isAdmin ? 'Store Admin' : cleanUsername,
        username: cleanUsername,
        role: isAdmin ? 'admin' : 'customer',
      });
    }
  };

  const validateRegister = () => {
    const errs = {};

    if (!name.trim()) {
      errs.name = 'Name is required.';
    }

    if (!email.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Enter a valid email address.';
    }

    if (!phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(phone.trim())) {
      errs.phone = 'Phone number must be 10 digits.';
    }

    if (!gender) {
      errs.gender = 'Please select a gender.';
    }

    if (!regUsername.trim()) {
      errs.username = 'Username is required.';
    }

    if (!regPassword.trim()) {
      errs.password = 'Password is required.';
    } else if (regPassword.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }

    setRegErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!validateRegister()) return;

    if (typeof onAuthSuccess === 'function') {
      onAuthSuccess({
        name: name.trim(),
        username: regUsername.trim(),
        email: email.trim(),
        phone: phone.trim(),
        gender,
        role: 'customer',
      });
    }
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center py-4 px-3"
      style={{
        background: 'linear-gradient(135deg, #f6ece8 0%, #ead6d0 70%, #d8b4ad 100%)',
      }}
    >
      {/* Switcher buttons */}
      <div className="btn-group mb-3 shadow-sm">
        <button
          type="button"
          className="btn"
          style={{
            backgroundColor: mode === 'login' ? '#4a1c24' : '#ffffff',
            color: mode === 'login' ? '#ffffff' : '#4a1c24',
            borderColor: '#4a1c24',
          }}
          onClick={() => setMode('login')}
        >
          Login
        </button>
        <button
          type="button"
          className="btn"
          style={{
            backgroundColor: mode === 'register' ? '#4a1c24' : '#ffffff',
            color: mode === 'register' ? '#ffffff' : '#4a1c24',
            borderColor: '#4a1c24',
          }}
          onClick={() => setMode('register')}
        >
          Register
        </button>
      </div>

      {/* 1. LOGIN CARD */}
      {mode === 'login' && (
        <div className="card border-0 p-4 shadow-lg rounded-4" style={{ width: '100%', maxWidth: '370px' }}>
          <img
            src={aurImg}
            alt="User Avatar"
            className="img-fluid mx-auto d-block mb-3 rounded-circle border"
            style={{ width: '110px', height: '110px', objectFit: 'cover' }}
          />
          <h4 className="text-center fw-bold mb-1" style={{ color: '#4a1c24', letterSpacing: '1.5px' }}>
            AURASTYLE
          </h4>
          

          <form onSubmit={handleLoginSubmit} noValidate>
            <div className="mb-3">
              <input
                type="text"
                className={`form-control ${loginErrors.username ? 'is-invalid' : ''}`}
                placeholder="Username (or 'admin')"
                value={loginUsername}
                onChange={(e) => {
                  setLoginUsername(e.target.value);
                  if (loginErrors.username) setLoginErrors({ ...loginErrors, username: '' });
                }}
              />
              {loginErrors.username && (
                <div className="invalid-feedback">{loginErrors.username}</div>
              )}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className={`form-control ${loginErrors.password ? 'is-invalid' : ''}`}
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  if (loginErrors.password) setLoginErrors({ ...loginErrors, password: '' });
                }}
              />
              {loginErrors.password && (
                <div className="invalid-feedback">{loginErrors.password}</div>
              )}
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn w-100 text-white fw-semibold py-2"
                style={{ backgroundColor: '#4a1c24' }}
              >
                Login
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2. REGISTER CARD */}
      {mode === 'register' && (
        <div className="card border-0 p-4 shadow-lg rounded-4" style={{ width: '100%', maxWidth: '370px' }}>
          <img
            src={aurImg}
            alt="User Avatar"
            className="img-fluid mx-auto d-block mb-3 rounded-circle border"
            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
          />
          <h4 className="text-center fw-bold mb-3" style={{ color: '#4a1c24' }}>
            Create Account
          </h4>

          <form onSubmit={handleRegisterSubmit} noValidate>
            <div className="mb-2">
              <input
                type="text"
                className={`form-control ${regErrors.name ? 'is-invalid' : ''}`}
                placeholder="Full Name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (regErrors.name) setRegErrors({ ...regErrors, name: '' });
                }}
              />
              {regErrors.name && <div className="invalid-feedback">{regErrors.name}</div>}
            </div>

            <div className="mb-2">
              <input
                type="email"
                className={`form-control ${regErrors.email ? 'is-invalid' : ''}`}
                placeholder="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (regErrors.email) setRegErrors({ ...regErrors, email: '' });
                }}
              />
              {regErrors.email && <div className="invalid-feedback">{regErrors.email}</div>}
            </div>

            <div className="mb-2">
              <input
                type="tel"
                className={`form-control ${regErrors.phone ? 'is-invalid' : ''}`}
                placeholder="Phone (10 digits)"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (regErrors.phone) setRegErrors({ ...regErrors, phone: '' });
                }}
              />
              {regErrors.phone && <div className="invalid-feedback">{regErrors.phone}</div>}
            </div>

            <div className="mb-2">
              <select
                className={`form-select ${regErrors.gender ? 'is-invalid' : ''}`}
                value={gender}
                onChange={(e) => {
                  setGender(e.target.value);
                  if (regErrors.gender) setRegErrors({ ...regErrors, gender: '' });
                }}
              >
                <option value="">Select Gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
              {regErrors.gender && <div className="invalid-feedback">{regErrors.gender}</div>}
            </div>

            <div className="mb-2">
              <input
                type="text"
                className={`form-control ${regErrors.username ? 'is-invalid' : ''}`}
                placeholder="Username"
                value={regUsername}
                onChange={(e) => {
                  setRegUsername(e.target.value);
                  if (regErrors.username) setRegErrors({ ...regErrors, username: '' });
                }}
              />
              {regErrors.username && <div className="invalid-feedback">{regErrors.username}</div>}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className={`form-control ${regErrors.password ? 'is-invalid' : ''}`}
                placeholder="Password (min 6 chars)"
                value={regPassword}
                onChange={(e) => {
                  setRegPassword(e.target.value);
                  if (regErrors.password) setRegErrors({ ...regErrors, password: '' });
                }}
              />
              {regErrors.password && <div className="invalid-feedback">{regErrors.password}</div>}
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn w-100 text-white fw-semibold py-2"
                style={{ backgroundColor: '#b85d6e' }}
              >
                Register
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}