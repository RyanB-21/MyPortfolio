import { Link } from 'react-router-dom';

// Home is the landing page. It welcomes the visitor, links to the
// About page, and states the site owner's mission statement.
export default function Home() {
  return (
    <div>
      <h1>Welcome to My Portfolio</h1>
      <p>I'm Ryan Baboolal, a Digital Health Engineering Technology student passionate about building software that makes healthcare better.</p>

      {/* Link to the About page, navigates without reloading the page */}
      <Link to="/about">Learn more about me</Link>

      <h2>Mission Statement</h2>
      <p>My mission is to combine technology and healthcare to build practical, user-friendly solutions that improve people's lives — while continuously learning and growing as a developer.</p>
    </div>
  )
}