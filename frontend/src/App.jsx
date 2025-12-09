// frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing'; // Import the new page
import Home from './pages/Home';
import Room from './pages/Room';

function App() {
  return (
    <Router>
      <Routes>
        {/* Route 1: The Landing Page (First thing user sees) */}
        <Route path="/" element={<Landing />} />
        
        {/* Route 2: The "Login/Register" Form (Old Home) */}
        <Route path="/join" element={<Home />} />
        
        {/* Route 3: The Actual Video Room */}
        <Route path="/room/:roomId" element={<Room />} />
      </Routes>
    </Router>
  );
}

export default App;