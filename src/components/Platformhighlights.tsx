'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

const FeatureCard = ({ icon, title, description, index }: FeatureCardProps) => {
  return (
    <motion.div
      className="flex flex-col bg-white rounded-[11px] overflow-hidden w-full h-[460px] border-[0.5px] border-[#D7D7D7]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
    >
      <div className="relative w-full h-[324px] flex-shrink-0">
        <Image
          src={icon}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 405px"
        />
      </div>
      <div className="p-6 flex-1">
        <h3 className="text-[20px] font-semibold leading-[28px] text-[#181818] mb-2">
          {title}
        </h3>
        <p className="text-[14px] leading-[20px] text-[#717171]">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const PlatformHighlights = () => {
  const features = [
    {
      icon: '/images/plaftform/package-receiving.png',
      title: 'Package Receiving',
      description: 'We receive your international orders at our overseas warehouse.'
    },
    {
      icon: '/images/plaftform/parcel-consolidation.png',
      title: 'Parcel Consolidation',
      description: 'Combine multiple packages into one shipment to reduce shipping costs.'
    },
    {
      icon: '/images/plaftform/shipping-calculator.png',
      title: 'Shipping Cost Calculator',
      description: 'See your shipping cost before paying. No surprises.'
    },
    {
      icon: '/images/plaftform/real-time-tracking.png',
      title: 'Real-Time Tracking',
      description: 'Track your shipment every step of the way.'
    },
    {
      icon: '/images/plaftform/assisted-purchase.png',
      title: 'Assisted Purchase',
      description: 'We help you buy from stores that don\'t ship internationally.'
    },
    {
      icon: '/images/plaftform/featuresorder-notifications.png',
      title: 'Order Notifications',
      description: 'Get instant updates on your package status.'
    }
  ];

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 overflow-hidden bg-white">
      <motion.div
        className="flex justify-center mb-4 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <span className="inline-flex items-center justify-center px-4 py-2 bg-[#D1FFFB] border-[0.5px] border-[#47FFEE] rounded-full text-[#003631] text-sm font-medium">
          Platform Highlights
        </span>
      </motion.div>

      <motion.div
        className="text-center mb-12 sm:mb-16 px-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-[48px] md:leading-[57.6px] font-medium text-[#181818] mb-4">
          Everything You Need, In One Place
        </h2>
        <p className="text-base sm:text-lg text-[#717171]">
          All your global shopping and shipping tools, together.
        </p>
      </motion.div>

      <div className="max-w-[1264px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformHighlights;
