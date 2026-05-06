import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import { images } from '../assets/images';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: 'easeOut' },
  }),
};

const scrollTo = (sel) =>
  document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' });

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center"
    >
      {/* Background image — desaturated + hue-shifted cool */}
      <div
        className="absolute inset-0 bg-cover bg-center placeholder-img"
        style={{
          backgroundImage: `url(${images.hero})`,
          filter: 'saturate(0.6) brightness(0.8) hue-rotate(10deg)',
        }}
      />

      {/* Dark navy overlay with blue cast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,13,0.5), rgba(5,12,25,0.7) 60%, rgba(5,8,13,0.95) 100%), linear-gradient(120deg, rgba(5,25,55,0.65), rgba(0,50,100,0.4) 45%, transparent 75%)',
        }}
      />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.07] bg-grid-pattern"
        style={{ backgroundSize: '40px 40px' }}
      />

      {/* Floating accent blobs */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-primary/25 blur-[120px] animate-pulse-slow" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-accent/25 blur-[120px] animate-pulse-slow" />

      {/* Content */}
      <div className="container-base relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="max-w-3xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="section-eyebrow mb-5 sm:mb-6 text-[10px] sm:text-xs"
          >
            <span className="h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
            #1 Premium Fitness In Pune
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="heading-display text-[2.5rem] leading-[1] sm:text-6xl md:text-7xl lg:text-8xl text-white text-glow"
          >
            Transform Your Body.
            <br />
            <span className="gradient-text">Transform Your Life.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-5 sm:mt-7 max-w-xl text-base sm:text-lg md:text-xl text-white/70 leading-relaxed"
          >
            Step into a space built for warriors. World-class equipment,
            elite trainers, and a community that pushes you past every limit.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4"
          >
            <button onClick={() => scrollTo('#pricing')} className="btn-primary w-full sm:w-auto">
              Join Now <FiArrowRight className="text-lg" />
            </button>
            <button onClick={() => scrollTo('#cta')} className="btn-outline w-full sm:w-auto">
              <FiPlay className="text-base" /> Book Free Trial
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-12 sm:mt-16 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl"
          >
            {[
              { num: '5K+', label: 'Members' },
              { num: '50+', label: 'Trainers' },
              { num: '98%', label: 'Success' },
            ].map((s) => (
              <div key={s.label} className="border-l-2 border-brand-primary pl-3 sm:pl-4">
                <div className="font-display text-2xl sm:text-3xl md:text-4xl gradient-text">
                  {s.num}
                </div>
                <div className="text-[10px] sm:text-xs md:text-sm uppercase tracking-wider text-white/60 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — hidden on small screens to avoid overlap */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <div className="h-10 w-[2px] bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}
