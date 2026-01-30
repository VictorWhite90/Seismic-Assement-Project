'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Store {
  name: string;
  imageName: string;
}

const stores: Store[] = [
  { name: 'Adidas', imageName: 'adidas' },
  { name: 'Chanel', imageName: 'chanel' },
  { name: 'Nike', imageName: 'nike' },
  { name: 'Chanel', imageName: 'chanel' },
  { name: 'Amazon', imageName: 'amazon' },
  { name: 'eBay', imageName: 'ebay' },
  { name: 'The North Face', imageName: 'thenorthface' },
  { name: 'Amazon', imageName: 'amazon' },
];

const PopularStores = () => {
  return (
    <section className="w-full bg-white py-14">
      <div className="max-w-[1512px] mx-auto px-4 sm:px-6 lg:px-[124px]">
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <span className="inline-flex items-center justify-center px-[9px] py-[6px] bg-[#D1FFFB] border-[0.5px] border-[#47FFEE] rounded-full text-[#717171] text-sm">
            Popular Stores
          </span>
        </motion.div>

        <motion.div
          className="max-w-[1264px] mx-auto text-center mb-8 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <h1 className="text-3xl sm:text-4xl lg:text-[57.6px] font-medium lg:leading-[57.6px] text-[#181818]">
            Top Stores Nigerians Shop From
          </h1>
          <p className="max-w-[622px] mx-auto text-sm sm:text-base text-[#717171] leading-[25.6px]">
            Shop from trusted international brands across fashion, electronics, home, and more. We
            handle the delivery from abroad and bring your items safely to Nigeria.
          </p>
        </motion.div>

        <div className="max-w-[1264px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {stores.map((store, index) => (
            <motion.div
              key={`${store.imageName}-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              viewport={{ once: true, amount: 0.3 }}
              className="w-full h-[140px] min-h-[140px] max-h-[140px] bg-[#EDEDED] rounded-[11px] flex items-center justify-center px-[9px] py-[13px] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={`/images/stores/${store.imageName}.png`}
                  alt={`${store.name} logo`}
                  width={200}
                  height={100}
                  className="object-contain max-w-full max-h-full"
                  priority={index < 4}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularStores;
