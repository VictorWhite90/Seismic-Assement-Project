'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full bg-[#003631]">
      <div className="max-w-[1513px] mx-auto px-6 sm:px-8 lg:px-[124px] pt-[68px] pb-[56px]">
        <motion.div
          className="flex flex-col items-center gap-[7px] mb-[56px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <Image
            src="/images/scg_logo_dtunha_logo.png"
            alt="SCG"
            width={160}
            height={46}
            className="h-12 w-auto brightness-0 invert"
          />
          <p className="text-[#008F82] text-center max-w-[472px] leading-[28.8px]">
            Shop internationally, receive your items in Nigeria. Simply, safely, and transparently.
          </p>
        </motion.div>

        <motion.nav
          className="flex flex-wrap items-center justify-center gap-[9px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <button className="rounded-full border border-[#008F82] text-[#008F82] hover:bg-[#008F82]/10 transition-colors font-normal px-6 py-4 text-sm sm:text-base whitespace-nowrap">
            How it Works
          </button>
          <button className="rounded-full border border-[#008F82] text-[#008F82] hover:bg-[#008F82]/10 transition-colors font-normal px-6 py-4 text-sm sm:text-base whitespace-nowrap">
            Features
          </button>
          <button className="rounded-full border border-[#008F82] text-[#008F82] hover:bg-[#008F82]/10 transition-colors font-normal px-6 py-4 text-sm sm:text-base whitespace-nowrap">
            FAQs
          </button>
          <button className="rounded-full border border-[#008F82] text-[#008F82] hover:bg-[#008F82]/10 transition-colors font-normal px-6 py-4 text-sm sm:text-base whitespace-nowrap">
            Contact Us
          </button>
          <button className="rounded-full border border-[#008F82] text-[#008F82] hover:bg-[#008F82]/10 transition-colors font-normal px-6 py-4 text-sm sm:text-base whitespace-nowrap">
            Track Order
          </button>
          <button className="rounded-full border border-[#008F82] text-[#008F82] hover:bg-[#008F82]/10 transition-colors font-normal px-6 py-4 text-sm sm:text-base whitespace-nowrap">
            Terms of Service
          </button>
        </motion.nav>
      </div>

      <motion.div
        className="border-t-[0.5px] border-[#008F82] py-[9px] px-6 sm:px-8 lg:px-[124px]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <p className="text-white text-center text-sm">
          &copy; 2025 SCG. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
