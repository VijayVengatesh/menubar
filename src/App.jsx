import Navbar from './Components/Navbar';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Project from './page/Project';
import Contact from './page/Contact';
import Home from './page/Home';
import Experience from './page/Experience';
import Dashboard from './page/Dashboard';
import Login from './page/Login';

function App() {
  return (
    <div className="d-flex">
      <Navbar />
      <div className="flex-grow-1 p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Project />} /> 
          <Route path='/contact' element={<Contact />} />
          <Route path='/experience' element={<Experience />} />
          <Route path='/dashboard' element={<Dashboard/>}/>       
          <Route path='/login' element={<Login/>}/>  
        </Routes>
      </div>
    </div>
  );
}

export default App;