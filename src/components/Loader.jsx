import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-brand-black flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-6">
            {/* Pulsing ring */}
            <div className="relative w-20 h-20">
              <span className="absolute inset-0 rounded-full border-2 border-brand-primary animate-ping" />
              <span className="absolute inset-2 rounded-full border-2 border-brand-accent/70" />
              <span className="absolute inset-0 flex items-center justify-center font-display text-2xl gradient-text">
                IF
              </span>
            </div>
            <p className="font-display text-sm tracking-[0.5em] text-white/60">
              LOADING
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
