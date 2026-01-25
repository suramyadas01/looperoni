import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DrumMachine from './components/DrumMachine';
import Walkthrough from './pages/Walkthrough';

function App() {
  return (
    <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '20px' }}>
        <Routes>
          <Route path="/" element={<DrumMachine />} />
          <Route path="/walkthrough" element={<Walkthrough />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
