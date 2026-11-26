import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

// Layout renders the site logo and the navigation bar that links
// to every page. It appears at the top of every route via MainRouter.
// The right-hand links change depending on whether someone is signed in.
export default function Layout() {
  const { user, isSignedIn, isAdmin, signout } = useAuth();
  const navigate = useNavigate();

  // Signs the user out and sends them back to the Home page
  const handleSignout = async () => {
    await signout();
    navigate('/');
  };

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

        {/* Only admins see the link to the contact messages */}
        {isAdmin && (
          <>
            {' '}| <Link to="/contacts">Messages</Link>
          </>
        )}

        {isSignedIn ? (
          <>
            {' '}| <span>{user.name} ({user.role})</span>{' '}
            <button onClick={handleSignout} style={{ marginLeft: '8px' }}>Sign Out</button>
          </>
        ) : (
          <>
            {' '}| <Link to="/signup">Sign Up</Link> | <Link to="/signin">Sign In</Link>
          </>
        )}
      </nav>
      <hr />
    </div>
  );
}