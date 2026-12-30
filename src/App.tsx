import { useEffect } from 'react';
import { HashRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { SmallIntro } from './components/Intro';
import { TourPackages } from './components/TourPackages';
import { SmallQuotes } from './components/SmallQuotes';
import { Booking } from './components/BookingSection';
import { Footer } from './components/Footer';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname === '/' && hash === '#stories') {
      document.getElementById('stories')?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <div className="bg-cream min-h-screen w-full overflow-x-hidden selection:bg-terracotta selection:text-white">
      <Navigation />
      <main>
        <Hero />
        <SmallIntro />
        <TourPackages />
        <SmallQuotes />
        <Booking />
      </main>
      <Footer />
    </div>);

}
export function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/tour/:tourId" element={<TourDetailPage />} />
        <Route path="/stories" element={<Navigate to="/#stories" replace />} />
        <Route path="*" element={
          <main className="min-h-screen bg-cream flex items-center justify-center p-6 text-center">
            <div>
              <h1 className="font-serif text-3xl text-deep-brown mb-4">This page couldn’t be found</h1>
              <p className="text-warm-gray mb-6">Explore our tours or contact us to plan your trip.</p>
              <Link to="/" className="text-terracotta underline mr-6">Explore tours</Link>
              <Link to="/contact" className="text-terracotta underline">Contact us</Link>
            </div>
          </main>
        } />
      </Routes>
      <FloatingWhatsApp />
      {import.meta.env.VITE_DISABLE_VERCEL_ANALYTICS !== 'true' && <Analytics />}
    </HashRouter>);

}
