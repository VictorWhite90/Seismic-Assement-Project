'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TrustItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const TrustItem = ({ icon, title, description, index }: TrustItemProps) => (
  <motion.div
    className="flex flex-col items-center text-center px-4 py-8 rounded-2xl bg-[#F5F5F5]"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.12 }}
    viewport={{ once: true, amount: 0.3 }}
    whileHover={{ y: -4, backgroundColor: '#EEEEEE' }}
  >
    <motion.div
      className="w-14 h-14 mb-5 flex items-center justify-center text-[#003631]"
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.12 + 0.2, type: 'spring', stiffness: 200 }}
      viewport={{ once: true }}
    >
      {icon}
    </motion.div>
    <h3 className="text-[18px] font-semibold text-[#181818] mb-2">{title}</h3>
    <p className="text-[14px] leading-[22px] text-[#717171] max-w-[220px]">{description}</p>
  </motion.div>
);

const WhyChooseUs = () => {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-[1264px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TrustItem
            index={0}
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            }
            title="Shop Globally"
            description="Buy from US and other international stores."
          />

          <TrustItem
            index={1}
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6h6v6" />
                <path d="M10 10h4" />
              </svg>
            }
            title="Overseas Warehouse"
            description="We receive and process your items securely."
          />

          <TrustItem
            index={2}
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M5 17H3V6a1 1 0 0 1 1-1h9v12m-4 0h6m4 0h2v-6h-8m0-5h5l3 5" />
              </svg>
            }
            title="Delivered to Nigeria"
            description="Your package arrives at your chosen Nigerian address."
          />

          <TrustItem
            index={3}
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            }
            title="Transparent & Secure"
            description="Clear costs, real tracking, safe payments."
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
