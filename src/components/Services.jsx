import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import {
  GiBoxingGlove,
  GiGroupedDrops,
  GiRunningShoe,
  GiWeightLiftingUp,
} from "react-icons/gi";

const SERVICES = [
  {
    icon: <GiWeightLiftingUp />,
    title: "Weight Training",
    desc: "Build raw strength with premium racks, free weights, and structured progression programs.",
  },
  {
    icon: <GiRunningShoe />,
    title: "Cardio & HIIT",
    desc: "Burn fat and boost endurance with high-intensity intervals on top-tier cardio equipment.",
  },
  {
    icon: <GiBoxingGlove />,
    title: "Personal Training",
    desc: "One-on-one coaching tailored to your goals, body type, and lifestyle for fastest results.",
  },
  {
    icon: <GiGroupedDrops />,
    title: "Group Classes",
    desc: "Energy-packed sessions — yoga, Zumba, CrossFit, and more — that turn workouts into a movement.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      {/* Soft background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-primary/5 blur-[120px]" />

      <div className="container-base relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow mb-5">Our Programs</span>
          <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-5">
            Train Smart. <span className="gradient-text">Train Hard.</span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Pick the program that matches your goals — every track is built and
            led by certified coaches.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-base group"
            >
              {/* gradient border glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-brand-accent/5" />
              </div>

              <div className="relative">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-2xl sm:text-3xl text-white mb-4 sm:mb-6 shadow-blue-md group-hover:scale-110 transition-transform duration-500">
                  {s.icon}
                </div>
                <h3 className="font-display text-lg sm:text-2xl tracking-wider mb-2 sm:mb-3">
                  {s.title}
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {s.desc}
                </p>
                <div className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-brand-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <FiArrowUpRight />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
