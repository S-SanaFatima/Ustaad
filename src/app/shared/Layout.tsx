import { ReactNode, useState, useEffect } from 'react';
import { motion } from 'motion/react';

// Skip entrance animation on the very first page load (SSR hydration) to prevent
// the flash: pre-rendered HTML visible → motion snaps to opacity:0 → fades back in.
// After first mount this becomes false so SPA navigations animate normally.
let isFirstMount = true;
import TrustBar from './TrustBar';
import Header from './Header';
import Footer from './Footer';
import FloatingWidget from './FloatingWidget';
import OrientationStrip from './OrientationStrip';
import { scrollToHashWhenReady } from '../../lib/scrollToHash';
import { applyArabic, getLang } from '../../lib/arabic';

interface LayoutProps {
  children: ReactNode;
  floatingCTAs?: ReactNode;
  headerLogoAlt?: string;
  footerLogoAlt?: string;
  floatingWhatsappAlt?: string;
}

export default function Layout({ children, floatingCTAs, headerLogoAlt, footerLogoAlt, floatingWhatsappAlt }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [skipEntrance, setSkipEntrance] = useState(isFirstMount);

  useEffect(() => {
    if (isFirstMount) {
      isFirstMount = false;
      setSkipEntrance(false);
    }
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    const hash = window.location.hash;
    if (hash) {
      return scrollToHashWhenReady(hash);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Arabic: visitors who chose عربي get the self-hosted translation after hydration.
    const stopArabic = getLang() === 'ar' ? applyArabic(window.location.pathname) : undefined;

    return () => {
      window.removeEventListener('scroll', handleScroll);
      stopArabic?.();
    };
  }, []);

  return (
    <div className={`min-h-screen bg-[#f8fafc] font-sans text-gray-900 overflow-x-hidden selection:bg-blue-100 transition-padding duration-300 ${scrolled ? 'pt-14 lg:pt-16' : 'pt-[84px] lg:pt-[92px]'}`}>
      {/* Transparent container to allow premium frosted-glass blur scrolling */}
      <div className="fixed top-0 left-0 right-0 z-[9998] bg-transparent pointer-events-none" style={{ height: scrolled ? '64px' : '92px' }} />
      <TrustBar scrolled={scrolled} />
      <Header scrolled={scrolled} logoAlt={headerLogoAlt} />
      <motion.main
        initial={skipEntrance ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        {children}
      </motion.main>
      <Footer logoAlt={footerLogoAlt} />
      {floatingCTAs ?? <FloatingWidget />}
      <OrientationStrip />
      <style>{`
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
