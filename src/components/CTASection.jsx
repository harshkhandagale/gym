import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function CTASection() {
  return (
    <section id="cta" className="section-padding relative overflow-hidden">
      <div className="container-base">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 px-5 py-12 sm:px-8 sm:py-16 md:p-20"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(30,167,255,0.3), transparent 60%), radial-gradient(circle at 70% 80%, rgba(0,212,255,0.25), transparent 60%), linear-gradient(135deg, #0b1220, #05080d)',
          }}
        >
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.07] bg-grid-pattern pointer-events-none"
            style={{ backgroundSize: '40px 40px' }}
          />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <span className="section-eyebrow mb-5 sm:mb-6">No more excuses</span>
            <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-5 sm:mb-6 text-glow">
              Start Your Fitness <br />
              <span className="gradient-text">Journey Today</span>
            </h2>
            <p className="text-white/80 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed">
              The only workout you regret is the one you didn’t do. Step inside
              Infinite Fitness and meet the strongest version of yourself.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4">
              <button className="btn-primary">
                Get Started <FiArrowRight />
              </button>
              <button className="btn-outline">
                Talk to a Coach
              </button>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/60">
              <span>✓ No joining fees</span>
              <span>✓ Cancel anytime</span>
              <span>✓ 7-day money-back</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
