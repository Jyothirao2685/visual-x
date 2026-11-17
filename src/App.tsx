import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { StudentPage } from './pages/StudentPage';
import { BrandsPage } from './pages/BrandsPage';
import { CoursesPage } from './pages/CoursesPage';
import { PlansPage } from './pages/PlansPage';
import { ConnectPage } from './pages/ConnectPage';
import { AboutPage } from './pages/AboutPage';
import { PaymentWatermarkLockout } from './components/PaymentWatermarkLockout';

// Scroll to top or anchor on route changes
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  useEffect(() => {
    // Initialize Lenis smooth scroll if loaded
    if (typeof (window as any).Lenis !== 'undefined') {
      const lenis = new (window as any).Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      (window as any).lenisInstance = lenis;

      let frameId: number;
      function raf(time: number) {
        lenis.raf(time);
        frameId = requestAnimationFrame(raf);
      }
      frameId = requestAnimationFrame(raf);

      return () => {
        cancelAnimationFrame(frameId);
        lenis.destroy();
      };
    }
  }, []);

  return (
    <BrowserRouter>
      {/* Strict Payment Watermark & Total Usability Lockout */}
      <PaymentWatermarkLockout />

      <ScrollManager />
      {/* Underlying content disabled, blurred, and made completely unusable */}
      <div
        className="min-h-screen h-screen overflow-hidden pointer-events-none select-none blur-md grayscale opacity-25 flex flex-col bg-[#FBFCF8] text-[#121212] selection:bg-[#E32726] selection:text-white font-sans"
        aria-hidden="true"
        tabIndex={-1}
      >
        <Navbar />
        <main className="flex-1 pointer-events-none select-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/student" element={<StudentPage />} />
            <Route path="/brands" element={<BrandsPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/plans" element={<PlansPage />} />
            <Route path="/connect" element={<ConnectPage />} />
            <Route path="/about" element={<AboutPage />} />
            {/* Fallback route */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
