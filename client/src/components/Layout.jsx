import React from 'react';
import { Link } from 'react-router-dom';

// Layout renders the site logo and the navigation bar that links
// to every page. It appears at the top of every route via MainRouter.
export default function Layout() {
  return (
    <div>
      {/* Logo + site title, displayed side by side */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
        <img src="/logo.png" alt="RB Logo" style={{ width: '90px', margin: 0 }} />
        <h1>My Portfolio</h1>
      </div>

      {/* Navigation links using React Router's Link component,
          which changes the page without a full browser reload */}
      <nav style={{ textAlign: 'center' }}>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/education">Education</Link> | <Link to="/project">Project</Link> | <Link to="/services">Services</Link> | <Link to="/contact">Contact</Link>
      </nav>
      <hr />
    </div>
  );
}