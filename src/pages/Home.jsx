import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BookInfo from '../components/BookInfo';
import Footer from '../components/Footer';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#about-book') {
      const el = document.getElementById('about-book');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar variant="dark" />
      <main className="flex-1">
        <Hero />
        <BookInfo />
      </main>
      <Footer />
    </div>
  );
}
