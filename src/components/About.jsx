import { motion } from "framer-motion";
import { GiMuscleUp, GiWeightLiftingUp } from "react-icons/gi";
import { MdOutlineSpa } from "react-icons/md";
import { images } from "../assets/images";

const FEATURES = [
  {
    icon: <GiMuscleUp />,
    title: "Elite Trainers",
    text: "Certified coaches with proven track records guiding every rep, set, and meal plan.",
  },
  {
    icon: <GiWeightLiftingUp />,
    title: "Premium Equipment",
    text: "State-of-the-art machines, free weights, and functional zones built for serious results.",
  },
  {
    icon: <MdOutlineSpa />,
    title: "Energy Driven Space",
    text: "A bold, high-energy environment engineered to keep you motivated every session.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-base">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={images.about[0]}
                alt="Gym interior"
                loading="lazy"
                className="w-full h-[300px] sm:h-[420px] md:h-[520px] object-cover transition-transform duration-700 hover:scale-105"
                style={{
                  filter: "saturate(0.65) brightness(0.85) hue-rotate(10deg)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,8,13,0.15), rgba(5,12,25,0.7) 80%), linear-gradient(135deg, rgba(0,60,120,0.35), transparent 60%)",
                }}
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="hidden md:block absolute -bottom-10 -right-10 w-56 h-72 rounded-2xl overflow-hidden border-4 border-brand-black shadow-blue-md"
            >
              <img
                src={images.about[1]}
                alt="Workout"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{
                  filter: "saturate(0.65) brightness(0.85) hue-rotate(10deg)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-[rgba(5,25,55,0.2)] to-transparent" />
            </motion.div>

            {/* Stat badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -top-6 -left-6 hidden md:flex flex-col items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent text-white shadow-blue-lg"
            >
              <span className="font-display text-4xl">10+</span>
              <span className="text-xs uppercase tracking-widest">Years</span>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-eyebrow mb-5">About Infinite Fitness</span>
            <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-5 sm:mb-6">
              More Than A Gym. <br />
              <span className="gradient-text">A Lifestyle.</span>
            </h2>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-7 sm:mb-8">
              Infinite Fitness was built on one belief — every body is capable
              of greatness. We combine elite coaching, premium equipment, and an
              electric atmosphere to help you go further than you thought
              possible.
            </p>

            <div className="space-y-5">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 border border-brand-primary/30 flex items-center justify-center text-2xl text-brand-accent transition-all duration-300 group-hover:scale-110 group-hover:shadow-blue-md">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-xl tracking-wider mb-1">
                      {f.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {f.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
