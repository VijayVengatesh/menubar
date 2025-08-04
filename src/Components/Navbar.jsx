import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  List,
  HouseDoor,
  Speedometer2,
  Folder,
  Briefcase,
  Envelope,
  BoxArrowInRight,
} from 'react-bootstrap-icons';
import logo from '../assets/office.png';

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="bg-primary text-white p-3 d-flex flex-column align-items-center"
      style={{
        width: open ? '220px' : '80px',
        transition: 'width 0.3s',
        height: '100vh',
        position: 'relative',
      }}
    >
      {/* Logo */}
      <div className="mb-3">
        <img
          src={logo}
          alt="Logo"
          style={{
            width: open ? '120px' : '50px',
            height: open ? 'auto' : '20px',
            transition: 'all 0.3s',
          }}
        />
      </div>

      {/* Toggle Button */}
      <button
        className="btn btn-sm text-white mb-4"
        style={{
          background: 'transparent',
          border: 'none',
          outline: 'none',
          boxShadow: 'none',
        }}
        onClick={() => setOpen(!open)}
      >
        <List size={28} />
      </button>

      {/* Menu Items */}
      <div className="w-100">
        <ul className="nav nav-pills flex-column gap-2">
          <li className="nav-item d-flex align-items-center">
            <Link className="nav-link text-white d-flex align-items-center gap-2" to="/">
              <HouseDoor size={20} />
              {open && <span>Home</span>}
            </Link>
          </li>
          <li className="nav-item d-flex align-items-center">
            <Link className="nav-link text-white d-flex align-items-center gap-2" to="/dashboard">
              <Speedometer2 size={20} />
              {open && <span>Dashboard</span>}
            </Link>
          </li>
          <li className="nav-item d-flex align-items-center">
            <Link className="nav-link text-white d-flex align-items-center gap-2" to="/projects">
              <Folder size={20} />
              {open && <span>Projects</span>}
            </Link>
          </li>
          <li className="nav-item d-flex align-items-center">
            <Link className="nav-link text-white d-flex align-items-center gap-2" to="/experience">
              <Briefcase size={20} />
              {open && <span>Experience</span>}
            </Link>
          </li>
          <li className="nav-item d-flex align-items-center">
            <Link className="nav-link text-white d-flex align-items-center gap-2" to="/contact">
              <Envelope size={20} />
              {open && <span>Contact</span>}
            </Link>
          </li>

          {/* 🔐 Login Menu Item */}
          <li className="nav-item d-flex align-items-center mt-2">
            <Link className="nav-link text-white d-flex align-items-center gap-2" to="/login">
              <BoxArrowInRight size={20} />
              {open && <span>Login</span>}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
