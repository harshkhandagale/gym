import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
} from 'react-icons/fa6';
import { images } from '../assets/images';

const QUICK_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#testimonials' },
];

const SOCIALS = [
  { icon: <FaInstagram />, href: '#', label: 'Instagram' },
  { icon: <FaFacebookF />, href: '#', label: 'Facebook' },
  { icon: <FaYoutube />, href: '#', label: 'YouTube' },
  { icon: <FaXTwitter />, href: '#', label: 'X' },
];

const handleNav = (href) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-brand-black">
      <div className="container-base py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={images.logo}
                alt="Infinite Fitness"
                className="logo-knockout h-12 w-12 sm:h-14 sm:w-14 object-contain drop-shadow-[0_0_18px_rgba(30,167,255,0.55)]"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
              <span className="font-display text-xl sm:text-2xl tracking-wider">
                INFINITE <span className="gradient-text">FITNESS</span>
              </span>
            </div>
            <p className="text-white/60 max-w-md leading-relaxed mb-6">
              More than a gym — a movement. Built for those who refuse to
              settle and choose to grow stronger every single day.
            </p>
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-gradient-to-br hover:from-brand-primary hover:to-brand-accent hover:border-transparent transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-5 text-white">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => handleNav(l.href)}
                    className="text-white/60 hover:text-brand-accent transition-colors text-sm"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-5 text-white">
              Visit Us
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 text-brand-accent flex-shrink-0" />
                <span>Wadgaon Sheri, Pune, Maharashtra 411014</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-brand-accent flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-brand-accent flex-shrink-0" />
                <span>hello@infinitefitness.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-center text-xs uppercase tracking-widest text-white/40">
          <p>© {new Date().getFullYear()} Infinite Fitness. All rights reserved.</p>
          <p>
            Designed with <span className="text-brand-primary">♥</span> for warriors.
          </p>
        </div>
      </div>
    </footer>
  );
}
