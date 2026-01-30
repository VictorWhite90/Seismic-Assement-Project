'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const ShippingSection = () => {
  return (
    <section className="w-full bg-white py-14">
      <div className="max-w-[1512px] mx-auto px-4 sm:px-6 lg:px-[124px]">
        <div className="flex flex-col lg:flex-row gap-9 items-center">
          <motion.div
            className="w-full lg:w-[620px] flex flex-col gap-[11px] text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h1 className="text-3xl sm:text-4xl lg:text-[48px] lg:leading-[57.6px] font-bold text-[#181818]">
              Start Shipping From Abroad Without Stress
            </h1>
            <p className="text-base text-[#717171] leading-[25.6px]">
              Shop internationally with confidence and receive your items in Nigeria with ease.
            </p>
            <div className="mt-4">
              <motion.button
                className="bg-[#003631] hover:bg-[#00493f] text-white font-semibold py-4 px-8 rounded-full transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Create an Account
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="w-full lg:w-[620px] flex flex-col gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              className="w-full h-[200px] sm:h-[248px] relative rounded-3xl border border-gray-200 overflow-hidden bg-gray-50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Image
                src="/images/startshipping/connet.png"
                alt="Shopping cart illustration"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </motion.div>

            <div className="flex gap-6">
              <motion.div
                className="flex-1 h-[200px] sm:h-[248px] relative rounded-3xl border border-gray-200 overflow-hidden bg-gray-50"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <Image
                  src="/images/startshipping/connect2.png"
                  alt="Package confirmation illustration"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 298px"
                />
              </motion.div>

              <motion.div
                className="flex-1 h-[200px] sm:h-[248px] relative rounded-3xl border border-gray-200 overflow-hidden bg-gray-50"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <Image
                  src="/images/startshipping/connect3.png"
                  alt="Delivery route illustration"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 298px"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ShippingSection;
