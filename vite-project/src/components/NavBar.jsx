import React from 'react';
import './NavBar.css';

const NavBar = () => {
  return (
    <header className="navbar">
      <div className="logo">WanderWorld</div>
      <nav>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
