import { BrowserRouter as Router } from 'react-router-dom';
import MainRouter from './MainRouter';
import { AuthProvider } from './AuthContext';

// The App component is the entry point of the application.
// It wraps everything in a Router so that page navigation works
// without full page reloads, and in an AuthProvider so every page
// can check who is signed in.
const App = () => {
  return (
    <Router>
      <AuthProvider>
        <MainRouter />
      </AuthProvider>
    </Router>
  );
};

export default App;