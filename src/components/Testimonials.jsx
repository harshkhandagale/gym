import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import { images } from "../assets/images";

const REVIEWS = [
  {
    name: "Aarav Mehta",
    role: "Lost 22kg in 8 months",
    avatar: images.testimonialAvatars[0],
    text: "Infinite Fitness rebuilt me from the inside out. The coaches genuinely care, the energy is unreal, and every session feels like a step into a stronger version of myself.",
  },
  {
    name: "Priya Sharma",
    role: "Marathon Runner",
    avatar: images.testimonialAvatars[1],
    text: "I have trained at five gyms across three cities and nothing comes close. The equipment, the community, the coaching — every single detail is dialed in.",
  },
  {
    name: "Rohan Kapoor",
    role: "Powerlifter",
    avatar: images.testimonialAvatars[2],
    text: "My PRs went up faster here in 6 months than they did in the previous 2 years. The trainers know what they are doing and they push you to actually get there.",
  },
  {
    name: "Ishita Verma",
    role: "Working Mom",
    avatar: images.testimonialAvatars[3],
    text: "Flexible timings, clean facility, and a community that does not judge — I finally found a place where I can show up exactly as I am and still go further.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = REVIEWS.length;

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % total), 6000);
    return () => clearInterval(t);
  }, [total]);

  const next = () => setActive((a) => (a + 1) % total);
  const prev = () => setActive((a) => (a - 1 + total) % total);

  const r = REVIEWS[active];

  return (
    <section id="testimonials" className="section-padding relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px]" />

      <div className="container-base relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow mb-5">Member Stories</span>
          <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-5">
            What Our <span className="gradient-text">Warriors</span> Say
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-10 md:p-14 backdrop-blur">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 text-brand-accent mb-6">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="fill-brand-accent" />
                  ))}
                </div>
                <p className="text-base sm:text-lg md:text-2xl text-white/85 leading-relaxed font-light italic">
                  “{r.text}”
                </p>
                <div className="mt-6 sm:mt-8 flex flex-col items-center">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    loading="lazy"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-brand-accent shadow-blue-md"
                  />
                  <div className="mt-3 sm:mt-4 font-display text-lg sm:text-xl tracking-wider">
                    {r.name}
                  </div>
                  <div className="text-xs sm:text-sm text-brand-accent uppercase tracking-widest">
                    {r.role}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls — sit outside the card on desktop, below it on mobile */}
            <button
              onClick={prev}
              aria-label="Previous"
              className="hidden sm:flex absolute left-2 md:-left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/15 bg-black/40 backdrop-blur hover:border-brand-accent hover:text-brand-accent transition-colors items-center justify-center"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="hidden sm:flex absolute right-2 md:-right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/15 bg-black/40 backdrop-blur hover:border-brand-accent hover:text-brand-accent transition-colors items-center justify-center"
            >
              <FiChevronRight />
            </button>
          </div>

          {/* Mobile controls + dots */}
          <div className="flex items-center justify-center gap-4 sm:gap-3 mt-6">
            <button
              onClick={prev}
              aria-label="Previous"
              className="sm:hidden w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-brand-accent hover:text-brand-accent transition-colors flex items-center justify-center"
            >
              <FiChevronLeft />
            </button>
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to review ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active
                      ? "w-8 bg-gradient-to-r from-brand-primary to-brand-accent"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next"
              className="sm:hidden w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-brand-accent hover:text-brand-accent transition-colors flex items-center justify-center"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
