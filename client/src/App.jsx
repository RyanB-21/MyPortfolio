import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import MainRouter from './MainRouter';

// The App component is the entry point of the application.
// It wraps everything in a Router so that page navigation works
// without full page reloads.
const App = () => {
  return (
    <Router>
      <MainRouter />
    </Router>
  );
};

export default App;