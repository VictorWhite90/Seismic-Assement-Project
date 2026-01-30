'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface BuiltForCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  variant: 'left' | 'right';
  index: number;
}

const BuiltForCard = ({ title, description, imageSrc, imageAlt, variant, index }: BuiltForCardProps) => {
  const isLeft = variant === 'left';

  return (
    <motion.div
      className="flex flex-col w-full h-[660px] rounded-[32px] overflow-hidden bg-white"
      initial={{ opacity: 0, x: index === 0 ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: index * 0.2 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {isLeft && (
        <div className="px-8 pt-8 pb-4">
          <h3 className="text-[24px] font-semibold leading-[32px] text-[#181818] mb-2">
            {title}
          </h3>
          <p className="text-[16px] leading-[24px] text-[#717171]">
            {description}
          </p>
        </div>
      )}

      <div className="relative flex-1">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 620px"
          priority
        />
      </div>

      {!isLeft && (
        <div className="px-8 pt-4 pb-8">
          <h3 className="text-[24px] font-semibold leading-[32px] text-[#181818] mb-2">
            {title}
          </h3>
          <p className="text-[16px] leading-[24px] text-[#717171]">
            {description}
          </p>
        </div>
      )}
    </motion.div>
  );
};

const BuiltForSection = () => {
  const builtForData = [
    {
      title: 'Small Business Owners',
      description: 'Importing items for resale in Nigeria.',
      imageSrc: '/images/built_for/gemini man.png',
      imageAlt: 'Small business owner working on laptop',
      variant: 'left' as const
    },
    {
      title: 'Everyday Shoppers',
      description: 'Buying clothes, gadgets, and accessories from abroad.',
      imageSrc: '/images/built_for/gemini woamn.png',
      imageAlt: 'Everyday shopper with tablet and packages',
      variant: 'right' as const
    }
  ];

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-[1264px] mx-auto px-6">
        <motion.div
          className="w-full mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="inline-flex items-center justify-center mb-4">
            <span className="px-4 py-2 bg-[#D1FFFB] text-[#00C9B7] text-sm font-medium rounded-full">
              Built for You
            </span>
          </div>
          <h2 className="text-[48px] font-medium leading-[57.6px] tracking-[-0.01em] text-center text-[#181818] mb-4">
            Who Is This For?
          </h2>
          <p className="text-[16px] leading-[25.6px] text-center text-[#717171] max-w-[595px] mx-auto">
            Designed for Nigerians who shop internationally and want reliable delivery back home.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {builtForData.map((card, index) => (
            <BuiltForCard
              key={index}
              title={card.title}
              description={card.description}
              imageSrc={card.imageSrc}
              imageAlt={card.imageAlt}
              variant={card.variant}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuiltForSection;
