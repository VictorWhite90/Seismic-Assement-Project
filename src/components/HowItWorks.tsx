'use client';

import { motion } from 'framer-motion';

interface StepCardProps {
  stepNumber: string;
  stepLabel: string;
  title: string;
  description: string;
}

const StepCard = ({ stepNumber, stepLabel, title, description }: StepCardProps) => (
  <div className="w-[348px] flex flex-col gap-2">
    <div className="flex items-center justify-between bg-white rounded-full py-3 pr-3 pl-7 gap-4">
      <span className="text-base font-semibold text-[#181818] tracking-wider uppercase">
        {stepLabel}
      </span>
      <div className="w-11 h-11 rounded-full border-[1.5px] border-dashed border-[#717171] flex items-center justify-center text-[#717171] text-sm font-medium shrink-0">
        {stepNumber}
      </div>
    </div>
    <div className="bg-white rounded-3xl p-6 flex-1">
      <h4 className="text-lg font-bold text-[#181818] mb-2">{title}</h4>
      <p className="text-sm text-[#717171] leading-relaxed">{description}</p>
    </div>
  </div>
);

const desktopCardVariants = {
  hiddenLeft: { opacity: 0, x: -100, rotate: -6, scale: 0.88, filter: 'blur(4px)' },
  hiddenRight: { opacity: 0, x: 100, rotate: 6, scale: 0.88, filter: 'blur(4px)' },
  visible: { opacity: 1, x: 0, rotate: 0, scale: 1, filter: 'blur(0px)' },
};

const mobileCardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.92, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
};

const lineVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

const HowItWorks = () => {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.6 }}
        >
          <span className="inline-flex items-center px-6 py-3 bg-[#D1FFFB] border border-[#47FFEE]/50 rounded-full text-[#003631] text-sm font-semibold tracking-wider">
            Simple Steps
          </span>
        </motion.div>

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.6 }}
        >
          <h2 className="text-5xl lg:text-[64px] lg:leading-[70px] font-semibold text-[#181818]">
            How it Works
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-[#717171] leading-relaxed">
            Buying from international stores doesn&apos;t have to be complicated.
            Here&apos;s how we make it simple.
          </p>
        </motion.div>

        <motion.div
          className="relative mx-auto rounded-3xl overflow-hidden bg-[#FAFAFB]"
          style={{ maxWidth: 967, height: 1240 }}
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <img
            src="/images/background.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-[0.3]"
          />

          <div className="hidden lg:block relative z-10 h-full">
            <div className="relative mx-auto h-full" style={{ maxWidth: 967 }}>
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                viewBox="0 0 967 1240"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid meet"
              >
                <motion.circle
                  cx="398" cy="170" r="6" fill="#003631"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8, type: 'spring', stiffness: 200, damping: 12 }}
                />
                <motion.line
                  x1="398" y1="170" x2="430" y2="170" stroke="#003631" strokeWidth="2"
                  variants={lineVariants} initial="hidden" animate="visible"
                  transition={{ duration: 0.7, delay: 1, ease: 'easeOut' }}
                />
                <motion.line
                  x1="430" y1="170" x2="537" y2="380" stroke="#003631" strokeWidth="2"
                  variants={lineVariants} initial="hidden" animate="visible"
                  transition={{ duration: 0.9, delay: 1.3 }}
                />
                <motion.line
                  x1="537" y1="380" x2="569" y2="380" stroke="#003631" strokeWidth="2"
                  variants={lineVariants} initial="hidden" animate="visible"
                  transition={{ duration: 0.7, delay: 1.7 }}
                />
                <motion.circle
                  cx="569" cy="380" r="6" fill="#003631"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.9, type: 'spring', stiffness: 200, damping: 12 }}
                />

                <motion.circle
                  cx="743" cy="530" r="6" fill="#003631"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2.3, type: 'spring', stiffness: 200, damping: 12 }}
                />
                <motion.line
                  x1="743" y1="530" x2="743" y2="640" stroke="#003631" strokeWidth="2"
                  variants={lineVariants} initial="hidden" animate="visible"
                  transition={{ duration: 0.9, delay: 2.5 }}
                />
                <motion.circle
                  cx="743" cy="640" r="6" fill="#003631"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2.9, type: 'spring', stiffness: 200, damping: 12 }}
                />

                <motion.circle
                  cx="569" cy="770" r="6" fill="#003631"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 3.3, type: 'spring', stiffness: 200, damping: 12 }}
                />
                <motion.line
                  x1="569" y1="770" x2="537" y2="770" stroke="#003631" strokeWidth="2"
                  variants={lineVariants} initial="hidden" animate="visible"
                  transition={{ duration: 0.7, delay: 3.5 }}
                />
                <motion.line
                  x1="537" y1="770" x2="430" y2="1010" stroke="#003631" strokeWidth="2"
                  variants={lineVariants} initial="hidden" animate="visible"
                  transition={{ duration: 0.9, delay: 3.7 }}
                />
                <motion.line
                  x1="430" y1="1010" x2="398" y2="1010" stroke="#003631" strokeWidth="2"
                  variants={lineVariants} initial="hidden" animate="visible"
                  transition={{ duration: 0.7, delay: 4.1 }}
                />
                <motion.circle
                  cx="398" cy="1010" r="6" fill="#003631"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 4.3, type: 'spring', stiffness: 200, damping: 12 }}
                />
              </svg>

              <motion.div
                className="absolute left-[50px]"
                style={{ top: 50 }}
                variants={desktopCardVariants}
                initial="hiddenLeft"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.5, type: 'spring', stiffness: 120, damping: 14 }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <StepCard
                  stepNumber="01"
                  stepLabel="Step One"
                  title="Shop Online"
                  description="Buy items from international stores that ship to our overseas warehouse."
                />
              </motion.div>

              <motion.div
                className="absolute right-[50px]"
                style={{ top: 280 }}
                variants={desktopCardVariants}
                initial="hiddenRight"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.7, type: 'spring', stiffness: 120, damping: 14 }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <StepCard
                  stepNumber="02"
                  stepLabel="Step Two"
                  title="We Receive Your Item"
                  description="Your order arrives at our shared overseas warehouse, where it is checked in and prepared for shipping."
                />
              </motion.div>

              <motion.div
                className="absolute right-[50px]"
                style={{ top: 640 }}
                variants={desktopCardVariants}
                initial="hiddenRight"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.9, type: 'spring', stiffness: 120, damping: 14 }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <StepCard
                  stepNumber="03"
                  stepLabel="Step Three"
                  title="Choose Shipping & Pay"
                  description="Select your shipping option, view the cost, and complete payment."
                />
              </motion.div>

              <motion.div
                className="absolute left-[50px]"
                style={{ top: 900 }}
                variants={desktopCardVariants}
                initial="hiddenLeft"
                whileInView="visible"
                transition={{ duration: 1, delay: 1.1, type: 'spring', stiffness: 120, damping: 14 }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <StepCard
                  stepNumber="04"
                  stepLabel="Step Four"
                  title="Delivered to Nigeria"
                  description="Your package is shipped to Nigeria and delivered to your address, with tracking updates along the way."
                />
              </motion.div>
            </div>
          </div>

          <div className="lg:hidden relative z-10 p-8 space-y-12">
            {[
              { num: '01', label: 'Step One', title: 'Shop Online', desc: 'Buy items from international stores that ship to our overseas warehouse.' },
              { num: '02', label: 'Step Two', title: 'We Receive Your Item', desc: 'Your order arrives at our shared overseas warehouse, where it is checked in and prepared for shipping.' },
              { num: '03', label: 'Step Three', title: 'Choose Shipping & Pay', desc: 'Select your shipping option, view the cost, and complete payment.' },
              { num: '04', label: 'Step Four', title: 'Delivered to Nigeria', desc: 'Your package is shipped to Nigeria and delivered to your address, with tracking updates along the way.' },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                variants={mobileCardVariants}
                initial="hidden"
                whileInView="visible"
                transition={{
                  duration: 1,
                  delay: i * 0.25,
                  type: 'spring',
                  stiffness: 140,
                  damping: 16,
                }}
                viewport={{ once: true, amount: 0.35 }}
              >
                <StepCard
                  stepNumber={step.num}
                  stepLabel={step.label}
                  title={step.title}
                  description={step.desc}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;