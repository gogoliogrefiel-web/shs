
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Enrollment from './pages/Enrollment';
import Announcements from './pages/Announcements';
import Reviews from './pages/Reviews';
import DocumentRequest from './pages/DocumentRequest';
import Admin from './pages/Admin';
import Contact from './pages/Contact';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/enrollment" element={<Enrollment />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/documents" element={<DocumentRequest />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
};

export default App;
