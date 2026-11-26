import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import ContactList from './components/ContactList'
import Education from './components/Education'
import Project from './components/Project'
import Services from './components/Services'
import Layout from './components/Layout'
import Signup from './components/Signup'
import Signin from './components/Signin'

// MainRouter controls which page component is shown based on the
// current URL. It also renders the Layout (logo + nav bar) above
// every page so navigation is always visible.
const MainRouter = () => {
  return (
    <div>
      {/* Logo and navigation bar, shown on every page */}
      <Layout />

      {/* Routes maps each URL path to the component that should render */}
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/education" element={<Education />} />
        <Route exact path="/project" element={<Project />} />
        <Route exact path="/services" element={<Services />} />
        <Route exact path="/contact" element={<Contact />} />
        <Route exact path="/contacts" element={<ContactList />} />
        <Route exact path="/signup" element={<Signup />} />
        <Route exact path="/signin" element={<Signin />} />
      </Routes>
    </div>
  )
}

export default MainRouter