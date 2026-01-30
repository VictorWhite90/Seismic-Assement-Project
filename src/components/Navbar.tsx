'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - 80,
          behavior: 'smooth',
        });
      }
    }, 300);
  };

  const navLinks = [
    { name: 'How it Works', id: 'how-it-works' },
    { name: 'Features', id: 'features' },
    { name: 'FAQs', id: 'faqs' },
    { name: 'Support', id: 'support' },
  ];

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-[72px]">
            <div
              className="cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <Image
                src="/images/scg_logo_dtunha_logo.png"
                alt="SCG"
                width={140}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </div>

            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="relative text-[#003631] font-medium text-[15px] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#003631] after:scale-x-0 after:origin-center hover:after:scale-x-100 after:transition-transform after:duration-300"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('get-started')}
                className="bg-[#003631] text-white font-semibold px-7 py-3 rounded-full hover:bg-[#00493f] active:scale-95 transition-all duration-200"
              >
                Get Started
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center z-[60]"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-5 flex flex-col justify-between">
                <span
                  className={`block w-full h-[2px] bg-[#003631] rounded-full transition-all duration-300 origin-center ${
                    isMenuOpen ? 'rotate-45 translate-y-[9px]' : ''
                  }`}
                />
                <span
                  className={`block w-full h-[2px] bg-[#003631] rounded-full transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block w-full h-[2px] bg-[#003631] rounded-full transition-all duration-300 origin-center ${
                    isMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/30 z-40 md:hidden transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white z-50 md:hidden transition-transform duration-300 ease-out shadow-xl ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-[72px] px-6 border-b border-gray-100">
            <span className="text-lg font-semibold text-[#003631]">Menu</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors duration-200"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#181818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col px-6 pt-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="relative text-left text-[#181818] text-lg font-medium py-4 border-b border-gray-100 hover:text-[#003631] transition-colors duration-200 after:absolute after:left-0 after:bottom-3 after:h-0.5 after:bg-[#003631] after:w-0 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="px-6 mt-8">
            <button
              onClick={() => scrollToSection('get-started')}
              className="w-full bg-[#003631] text-white font-semibold py-4 rounded-full hover:bg-[#00493f] active:scale-95 transition-all duration-200"
            >
              Get Started
            </button>
          </div>

          <div className="mt-auto px-6 pb-8">
            <p className="text-[#717171] text-sm">
              Need help? <span className="text-[#003631] font-medium">Reach out to support</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
