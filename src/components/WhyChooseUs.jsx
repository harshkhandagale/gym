import { motion } from 'framer-motion';
import {
  FiAward,
  FiClock,
  FiDollarSign,
  FiUsers,
  FiZap,
  FiShield,
} from 'react-icons/fi';

const REASONS = [
  {
    icon: <FiAward />,
    title: 'Certified Trainers',
    text: 'Every coach holds elite international certifications.',
  },
  {
    icon: <FiZap />,
    title: 'Modern Equipment',
    text: 'Latest gear from the top fitness brands worldwide.',
  },
  {
    icon: <FiClock />,
    title: 'Flexible Timings',
    text: 'Open early to late so you train on your schedule.',
  },
  {
    icon: <FiDollarSign />,
    title: 'Affordable Plans',
    text: 'Premium experience at a price that just makes sense.',
  },
  {
    icon: <FiUsers />,
    title: 'Strong Community',
    text: 'Members and coaches who push you forward, every day.',
  },
  {
    icon: <FiShield />,
    title: 'Hygiene First',
    text: 'Cleaned and sanitized around the clock for your safety.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative">
      <div className="container-base">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow mb-5">Why Choose Us</span>
          <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-5">
            Built To Make You <span className="gradient-text">Unstoppable</span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Every detail of Infinite Fitness is engineered around one purpose —
            your transformation.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-accent/40 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-brand-accent/30 bg-brand-accent/10 text-brand-accent text-lg sm:text-xl flex items-center justify-center transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-primary group-hover:to-brand-accent group-hover:text-white group-hover:scale-110">
                {r.icon}
              </div>
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-1">{r.title}</h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{r.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
