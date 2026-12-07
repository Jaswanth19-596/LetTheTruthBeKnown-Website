import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import IntroScreen from './components/IntroScreen';
import TextToSpeech from './components/TextToSpeech';
import { RateLimitProvider } from './context/RateLimitContext';
import Home from './pages/Home';
import SeekingTruth from './pages/SeekingTruth';
import GospelTracts from './pages/GospelTracts';
import StopTracts from './pages/StopTracts';
import Discipleship from './pages/Discipleship';
import SalvationQuiz from './pages/SalvationQuiz';
import Resources from './pages/Resources';
import Books from './pages/Books';
import About from './pages/About';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';
import NextSteps from './pages/NextSteps';
import PrayerRequest from './pages/PrayerRequest';
import Give from './pages/Give';
import './styles/index.css';

function App() {
  // Keep intentional deep links intact; the cinematic introduces Home only.
  const [showIntro, setShowIntro] = useState(() => {
    if (window.location.pathname !== '/' || window.location.hash) return false;
    try {
      return !sessionStorage.getItem('introShown');
    } catch {
      return true;
    }
  });

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem('introShown', 'true');
    } catch {
      // The intro still completes when browser storage is unavailable.
    }
    setShowIntro(false);
  };

  useEffect(() => {
    if (!showIntro && window.location.pathname === '/' && !window.location.hash) {
      // Wait for React to remove inert before moving keyboard focus to Home.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.getElementById('home-title')?.focus({ preventScroll: true });
    }
  }, [showIntro]);

  return (
    <RateLimitProvider>
      {showIntro && <IntroScreen onComplete={handleIntroComplete} />}
      <Router>
        <ScrollToTop />
        <div className="app" inert={showIntro}>
          {/* Skip Navigation Link for Keyboard Accessibility */}
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="main-content" role="main">
            <Routes>
              <Route path="/"                element={<Home />} />
              <Route path="/seeking-truth"   element={<SeekingTruth />} />
              <Route path="/gospel-tracts"   element={<GospelTracts />} />
              <Route path="/stop-tracts"     element={<StopTracts />} />
              <Route path="/discipleship"    element={<Discipleship />} />
              <Route path="/salvation-quiz"  element={<SalvationQuiz />} />
              <Route path="/books"           element={<Books />} />
              <Route path="/resources"       element={<Resources />} />
              <Route path="/further-study"   element={<Resources furtherStudy />} />
              <Route path="/about"           element={<About />} />
              <Route path="/faqs"            element={<FAQs />} />
              <Route path="/contact"         element={<Contact />} />
              <Route path="/next-steps"      element={<NextSteps />} />
              <Route path="/prayer-request"  element={<PrayerRequest />} />
              <Route path="/give"            element={<Give />} />
            </Routes>
          </main>
          <Footer />
          <TextToSpeech />
        </div>
      </Router>
    </RateLimitProvider>
  );
}

export default App;

