import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

const PLANS = [
  {
    name: "Basic",
    price: 1499,
    tagline: "For getting started",
    features: [
      "Full gym access",
      "Locker room & showers",
      "Free fitness assessment",
      "2 group classes / month",
    ],
    cta: "Choose Basic",
    popular: false,
  },
  {
    name: "Pro",
    price: 2499,
    tagline: "Most chosen by members",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "2 personal training sessions",
      "Personalized meal plan",
      "Sauna & recovery zone",
    ],
    cta: "Choose Pro",
    popular: true,
  },
  {
    name: "Elite",
    price: 3999,
    tagline: "For serious transformations",
    features: [
      "Everything in Pro",
      "Unlimited PT sessions",
      "Body composition tracking",
      "Priority booking",
      "24/7 coach support",
    ],
    cta: "Go Elite",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding relative">
      <div className="container-base">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow mb-5">Membership Plans</span>
          <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-5">
            Pick Your <span className="gradient-text">Power Level</span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Simple pricing. No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-500 ${
                plan.popular
                  ? "bg-gradient-to-b from-brand-primary/20 to-brand-accent/10 border-2 border-brand-accent shadow-blue-lg lg:scale-105"
                  : "bg-white/[0.03] border border-white/10 hover:border-white/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent text-[10px] sm:text-xs font-bold uppercase tracking-widest text-white shadow-blue-sm whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <div className="mb-5 sm:mb-6">
                <h3 className="font-display text-2xl sm:text-3xl tracking-wider mb-1">
                  {plan.name}
                </h3>
                <p className="text-white/60 text-sm">{plan.tagline}</p>
              </div>

              <div className="mb-6 sm:mb-8">
                <span className="font-display text-4xl sm:text-5xl md:text-6xl gradient-text">
                  ₹{plan.price.toLocaleString("en-IN")}
                </span>
                <span className="text-white/60 ml-2 text-sm sm:text-base">
                  /month
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-white/80">
                    <span
                      className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        plan.popular
                          ? "bg-gradient-to-br from-brand-primary to-brand-accent text-white"
                          : "bg-white/10 text-brand-accent"
                      }`}
                    >
                      <FiCheck className="text-xs" />
                    </span>
                    <span className="text-sm">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={
                  plan.popular ? "btn-primary w-full" : "btn-outline w-full"
                }
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
