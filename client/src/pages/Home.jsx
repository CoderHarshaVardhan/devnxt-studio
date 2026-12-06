import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import NewsPortalSection from '../components/newsPortal/NewsPortalSection';
import WhyChooseUs from '../components/WhyChooseUs';
import TechStack from '../components/TechStack';
import Portfolio from '../components/Portfolio';
import Process from '../components/Process';
import Cta from '../components/Cta';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import './Home.css';

function Home() {
  const [showModal, setShowModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleModal = (e) => {
    if (e) e.preventDefault();
    setShowModal(!showModal);
    setIsMenuOpen(false); // Close mobile menu when opening modal
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    // Smooth scroll for anchor links
    const handleClick = (e) => {
      const href = e.currentTarget.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleClick);
    });

    // Intersection Observer for staggered reveal animations
    const observerOptions = {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealTargets = document.querySelectorAll(
      '.section-header, .stat-card-premium, .service-card-premium, .advantage-card-premium, .project-card-premium, .process-step-premium, .cta-content'
    );
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-item');
      el.style.transitionDelay = `${(idx % 4) * 70}ms`;
      observer.observe(el);
    });

    // Cleanup
    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleClick);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app-layout-container">
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      {/* Decorative ambient blurred glow blobs */}
      <div className="glow-blob blob-1"></div>
      <div className="glow-blob blob-2"></div>
      <div className="glow-blob blob-3"></div>

      <Navbar 
        isMenuOpen={isMenuOpen} 
        toggleMenu={toggleMenu} 
        toggleModal={toggleModal} 
        setIsMenuOpen={setIsMenuOpen} 
      />
      <Hero toggleModal={toggleModal} />
      <Stats />
      <Services />
      <NewsPortalSection />
      <WhyChooseUs />
      <TechStack />
      <Portfolio toggleModal={toggleModal} />
      <Process />
      <Cta toggleModal={toggleModal} />
      <Footer toggleModal={toggleModal} />

      {showModal && <ContactModal toggleModal={toggleModal} />}
    </div>
  );
}

export default Home;
