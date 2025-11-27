import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './Dashboard/HomePage';
import { WishPage } from './Dashboard/WishPage';
import { ReminderList } from './Dashboard/ReminderList';
import { SettingsPage } from './Dashboard/SettingsPage';
import { ProfilePage } from './Dashboard/ProfilePage';
import Navbar from './Dashboard/Navbar';

const checkCssLoaded = (): boolean => {
  return Array.from(document.styleSheets).some(
    (sheet) => sheet.href?.includes('App.css')
  );
};

function App() {
  const [cssLoaded, setCssLoaded] = useState(false);

  useEffect(() => {
    console.log('🎨 App mounted');
    
    const checkInterval = setInterval(() => {
      if (checkCssLoaded() || document.styleSheets.length > 0) {
        setCssLoaded(true);
        console.log('✅ CSS loaded');
        clearInterval(checkInterval);
      }
    }, 100);

    const timeout = setTimeout(() => {
      setCssLoaded(true);
      console.log('⏰ CSS timeout - proceeding');
      clearInterval(checkInterval);
    }, 1000);

    return () => {
      clearInterval(checkInterval);
      clearTimeout(timeout);
    };
  }, []);

  if (!cssLoaded) {
    console.log('⏳ Waiting for CSS');
    return (
      <div className="loading-screen d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="loader mx-auto"></div>
          <h1 className="loading-title mt-4">Happy Birthday</h1>
          <p className="loading-text mt-3">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wish" element={<WishPage />} />
          <Route path="/list" element={<ReminderList />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
