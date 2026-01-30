'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const images = [
  '/images/hero/hero-clothes.jpg',
  '/images/hero/hero-kitchen.jpg',
  '/images/hero/hero-chair.jpg',
  '/images/hero/hero-shoes.jpg',
  '/images/hero/hero-gadgets.jpg',
  '/images/hero/hero-tv.jpg',
  '/images/hero/hero-furniture.jpg',
];

const basePositions = [
  { width: 200, height: 200, top: 52, left: 0, rotation: 15, zIndex: 1 },
  { width: 200, height: 200, top: 0, left: 145, rotation: 10, zIndex: 2 },
  { width: 200, height: 200, top: 28.14, left: 317.14, rotation: 5, zIndex: 3 },
  { width: 200, height: 200, top: 8, left: 473.81, rotation: 0, zIndex: 10 },
  { width: 200, height: 200, top: 28.14, left: 613.81, rotation: -5, zIndex: 3 },
  { width: 200, height: 200, top: 0, left: 770.48, rotation: -10, zIndex: 2 },
  { width: 200, height: 200, top: 52, left: 902, rotation: -15, zIndex: 1 },
];

const ProductCard = ({
  src,
  position,
  index,
}: {
  src: string;
  position: typeof basePositions[0];
  index: number;
}) => (
  <motion.div
    className="absolute rounded-3xl overflow-hidden border border-gray-200/30 shadow-2xl bg-white"
    style={{
      width: position.width,
      height: position.height,
      left: position.left,
      top: position.top,
      transform: `rotate(${position.rotation}deg)`,
      zIndex: position.zIndex,
    }}
    animate={{
      y: [0, -20, 0],
      rotate: [
        position.rotation,
        position.rotation + (index % 2 === 0 ? 1.5 : -1.5),
        position.rotation,
      ],
    }}
    transition={{
      y: {
        duration: 5 + index * 0.6,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
      },
      rotate: {
        duration: 7 + index * 0.8,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
      },
    }}
  >
    <div className="relative w-full h-full">
      <Image
        src={src}
        alt="Featured product"
        fill
        className="object-cover"
        sizes="200px"
        priority={index < 3}
      />
    </div>
  </motion.div>
);

const MobileCarousel = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="md:hidden w-full my-10 px-4">
      <div className="relative w-full h-[220px] flex items-center justify-center">
        {images.map((src, i) => {
          const offset = i - current;
          const absOffset = Math.abs(offset);
          if (absOffset > 2) return null;

          return (
            <div
              key={src}
              className="absolute rounded-2xl overflow-hidden border border-gray-200/30 shadow-xl bg-white transition-all duration-500 ease-out"
              style={{
                width: 160,
                height: 180,
                transform: `translateX(${offset * 90}px) scale(${1 - absOffset * 0.12}) rotate(${offset * 4}deg)`,
                opacity: 1 - absOffset * 0.3,
                zIndex: 10 - absOffset,
              }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt="Featured product"
                  fill
                  className="object-cover"
                  sizes="160px"
                  priority={i < 3}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center gap-1.5 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-6 bg-[#003631]' : 'w-1.5 bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 80,
      behavior: 'smooth',
    });
  }
};

const Hero = () => {
  return (
    <section className="relative w-full bg-white flex flex-col items-center overflow-hidden pt-[100px] pb-[80px] md:pt-[162px] md:pb-[112px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center justify-center rounded-full font-normal mb-8 md:mb-10 px-6 py-3 text-[13px] md:text-[14px]"
        style={{
          backgroundColor: '#D1FFFB',
          border: '0.5px solid #47FFEE',
          color: '#003631',
          lineHeight: '22.4px',
          letterSpacing: '-0.02em',
        }}
      >
        Global Shopping, Made Simple
      </motion.div>

      <motion.h1
        className="text-center max-w-[90%] md:max-w-[848px] font-extrabold tracking-tight text-[#181818]"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.06, delayChildren: 0.4 },
          },
        }}
        style={{
          fontSize: 'clamp(2.25rem, 6vw, 3.75rem)',
          lineHeight: '1.1',
          fontWeight: 800,
          letterSpacing: '0.0025em',
        }}
      >
        {'Buy from International Stores.'.split('').map((char, i) => (
          <motion.span
            key={`line1-${i}`}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
        <br />
        {'We Deliver to Nigeria.'.split('').map((char, i) => (
          <motion.span
            key={`line2-${i}`}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.h1>

      <div className="hidden md:block relative mx-auto my-16 w-[1102px] h-[260px]">
        {images.map((src, i) => (
          <ProductCard
            key={src}
            src={src}
            position={basePositions[i]}
            index={i}
          />
        ))}
      </div>

      <MobileCarousel />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.2 }}
        className="text-center max-w-3xl px-6 text-[#6B7280] text-[15px] md:text-[17px]"
        style={{ lineHeight: '1.7' }}
      >
        We help{' '}
        <span style={{ fontWeight: 700, color: '#181818' }}>
          Nigerians shop from abroad
        </span>
        , receive items at our overseas warehouse, and ship them safely to Nigeria,{' '}
        <span style={{ fontWeight: 700, color: '#181818' }}>
          with clear pricing and full tracking.
        </span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="flex flex-col sm:flex-row gap-4 mt-10 md:mt-12"
      >
        <button
          onClick={() => scrollToSection('get-started')}
          className="rounded-full font-semibold transition-all hover:scale-105 active:scale-95 px-8 py-4 text-base md:text-lg shadow-lg bg-[#003631] text-white"
        >
          Get Started
        </button>
        <button
          onClick={() => scrollToSection('how-it-works')}
          className="rounded-full font-semibold transition-all hover:bg-gray-50 active:scale-95 px-8 py-4 text-base md:text-lg border border-[#003631] bg-white text-[#003631]"
        >
          How it Works
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
