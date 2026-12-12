import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import logo from "../assets/Aditya Infotech logo.png";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import abook from "../assets/autobook 1.png";
import book from "../assets/broker book.png";
import fbook from "../assets/finance book.png";

const footerCards = [
  {
    img: abook,
    text: "We have developed a powerful, all-in-one software specially designed for automobile dealers. Manage sales, service, inventory, CRM, and reports seamlessly from a single dashboard.",
    link: "https://autobook.co.in/",
    title: "AutoBook",
  },
  {
    img: book,
    text: "We are developing a smart management system specially for real estate brokers. Easily manage properties, leads, clients, payments, and follow-ups in one platform.",
    link: "/cloud-management",
    title: "Real Estate Broker System",
  },
  {
    img: fbook,
    text: "We have developed a secure and reliable system for co-operative credit societies. Easily manage members, savings, loans, EMI, and accounting from one platform.",
    link: null,
    title: "Credit Society Management",
  },
];

const socialLinks = [
  { Icon: Facebook, href: "#", label: "Facebook" },
  { Icon: Twitter, href: "#", label: "Twitter" },
  {
    Icon: Instagram,
    href: "https://www.instagram.com/aditya_infoway/",
    label: "Instagram",
  },
  {
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/aditya-infoway-7a8807286/",
    label: "LinkedIn",
  },
  { Icon: Youtube, href: "#", label: "YouTube" },
];

const companyLinks = [
  { name: "About Us", href: "#" },
  { name: "Services", href: "#" },
  { name: "Products", href: "#" },
  { name: "Contact Us", href: "#" },
];

const Footer = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % footerCards.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentCard = footerCards[currentSlide];

  return (
    <footer
      className="pt-15 text-white relative"
      style={{ background: "#082F49" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #00B8D9, transparent)",
          boxShadow: "0 0 20px rgba(0,184,217,0.5)",
        }}
      />

      <div className="container-enterprise pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Column 1: Brand */}
          <div>
            <img
              src={logo}
              alt="Logo"
              className="w-36 h-auto mb-5"
              loading="lazy"
            />
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6">
              ADITYA Infoway builds simple and elegant digital solutions that
              help businesses grow. We focus on quality, innovation, and user
              experience.
            </p>

            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#00B8D9] hover:-translate-y-1"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company links */}
          <div>
            <h3 className="font-bold text-white text-lg mb-5">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="footer-link-underline text-white/75 text-sm hover:text-[#00B8D9] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product carousel */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="font-bold text-white text-lg mb-5">Our Products</h3>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="h-40 w-full overflow-hidden">
                    <img
                      src={currentCard.img}
                      alt={currentCard.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="text-white font-bold text-base mb-2">
                      {currentCard.title}
                    </h4>
                    <p className="text-white/70 text-sm leading-relaxed mb-4 line-clamp-3">
                      {currentCard.text}
                    </p>
                    {currentCard.link ? (
                      <a
                        href={currentCard.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#00B8D9] footer-link-underline hover:text-white transition-colors"
                      >
                        Explore →
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#00B8D9]">
                        Explore →
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center items-center gap-4 pb-5">
                <button
                  onClick={() =>
                    setCurrentSlide(
                      (prev) =>
                        (prev - 1 + footerCards.length) % footerCards.length
                    )
                  }
                  className="w-10 h-10 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center transition-all duration-300 hover:bg-[#00B8D9] hover:border-[#00B8D9] hover:-translate-y-1"
                  aria-label="Previous product"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev + 1) % footerCards.length)
                  }
                  className="w-10 h-10 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center transition-all duration-300 hover:bg-[#00B8D9] hover:border-[#00B8D9] hover:-translate-y-1"
                  aria-label="Next product"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center">
        <div className="container-enterprise">
          <p className="text-white/60 text-xs sm:text-sm">
            © 2026 ADITYA Infoway. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
