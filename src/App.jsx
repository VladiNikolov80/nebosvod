import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Forecast from './pages/Forecast.jsx';
import CityDetail from './pages/CityDetail.jsx';
import Favorites from './pages/Favorites.jsx';
import Journal from './pages/Journal.jsx';
import JournalEntry from './pages/JournalEntry.jsx';
import Knowledge from './pages/Knowledge.jsx';
import Contacts from './pages/Contacts.jsx';
import Sources from './pages/Sources.jsx';
import Login from './pages/Login.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#content">Към съдържанието</a>
      <Header />
      <main id="content" className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/city/:id" element={<CityDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:id" element={<JournalEntry />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
