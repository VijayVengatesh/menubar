import React, { useState } from 'react';
import illustration from '../assets/login-img.png';
import s+logo from ;

function Login() {
  const [loginType, setLoginType] = useState('email');
  const [countryCode, setCountryCode] = useState('+91'); // default India

  const handleLoginTypeChange = (e) => {
    setLoginType(e.target.value);
  };

  const handleCountryChange = (e) => {
    setCountryCode(e.target.value);
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg p-4 w-100" style={{ maxWidth: '900px' }}>
        <div className="row">

          {/* Left Section (Image) */}
          <div className="col-md-6 d-flex justify-content-center align-items-center mb-4 mb-md-0">
            <img
              src={illustration}
              alt="illustration"
              className="img-fluid"
              style={{ maxHeight: '300px' }}
            />
          </div>

          {/* Right Section (Form) */}
          <div className="col-md-6 d-flex justify-content-center align-items-center mb-4 mb-md-0">
            <img
              src={illustration}
              alt="illustration"
              className="img-fluid"
              style={{ maxHeight: '300px' }}
            />
          </div>

            {/* Radio Buttons */}
            <div className="mb-3 d-flex justify-content-center gap-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  id="email"
                  name="loginType"
                  value="email"
                  checked={loginType === 'email'}
                  onChange={handleLoginTypeChange}
                />
                <label htmlFor="email" className="form-check-label">Email</label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  id="mobile"
                  name="loginType"
                  value="mobile"
                  checked={loginType === 'mobile'}
                  onChange={handleLoginTypeChange}
                />
                <label htmlFor="mobile" className="form-check-label">Mobile</label>
              </div>
            </div>

            {/* Input Fields */}
            {loginType === 'mobile' && (
              <div className="d-flex mb-3">
                <select
                  className="form-select me-2"
                  style={{ maxWidth: '150px' }}
                  value={countryCode}
                  onChange={handleCountryChange}
                >
                  <option value="+60">🇲🇾 +60 (Malaysia)</option>
                  <option value="+65">🇸🇬 +65 (Singapore)</option>
                  <option value="+91">🇮🇳 +91 (India)</option>
                </select>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Enter mobile number"
                />
              </div>
            )}

            {loginType === 'email' && (
              <input
                type="email"
                className="form-control mb-3"
                required
                placeholder="Enter your Email"
              />
            )}

            <input
              type="password"
              className="form-control mb-3"
              required
              placeholder="OTP"
            />

            <button
              onClick={() => alert("Successfully logged in")}
              className="btn btn-primary w-100"
            >
              Send OTP
            </button>

            <p className="text-center mt-3">
              Need help? <a href="#" target="_blank" rel="noopener noreferrer">Check our help portal</a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
