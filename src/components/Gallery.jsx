import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { images } from '../assets/images';

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding relative">
      <div className="container-base">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <span className="section-eyebrow mb-5">Real Results</span>
            <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Transformations That <br />
              <span className="gradient-text">Speak Louder Than Words</span>
            </h2>
          </div>
          <p className="md:max-w-md text-white/70 text-base sm:text-lg">
            Stories of grit, sweat, and reinvention — straight from our members
            who decided they were done waiting.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5 auto-rows-[160px] sm:auto-rows-[220px] md:auto-rows-[260px]">
          {images.gallery.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ filter: 'saturate(0.7) brightness(0.9) hue-rotate(10deg)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/90 via-[#05192e]/25 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-brand-accent">
                    Member Story
                  </div>
                  <div className="font-display text-2xl tracking-wider">
                    See more
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-primary group-hover:to-brand-accent transition-all">
                  <FiArrowUpRight />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
