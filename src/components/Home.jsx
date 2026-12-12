import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaChartLine,
  FaGlobe,
  FaMobileAlt,
  FaCogs,
  FaStar,
} from "react-icons/fa";
import heroImage from "../assets/ABOUTUS.jpg";

const industries = [
  { title: "Automobile Industries" },
  { title: "Real Estate Industries" },
  { title: "Finance Industries" },
  { title: "Garment Industries" },
  { title: "FMCG Industries" },
  { title: "Education Industries" },
  { title: "Food Industries" },
  { title: "Health Care Industries" },
  { title: "Clinic Industries" },
];

const cards = [
  {
    title: "Branding",
    desc: "Creative branding solutions including logo design, brand identity, and visual storytelling to strengthen your business presence.",
    icon: <FaChartLine />,
  },
  {
    title: "Web Development",
    desc: "Modern, responsive, and high-performance websites built using the latest web technologies for seamless user experience.",
    icon: <FaGlobe />,
  },
  {
    title: "App Development",
    desc: "Custom mobile application development for Android and iOS platforms with scalable and secure architecture.",
    icon: <FaMobileAlt />,
  },
  {
    title: "Customized Software Development",
    desc: "Tailor-made software solutions designed to automate processes, improve efficiency, and meet specific business requirements.",
    icon: <FaCogs />,
  },
];

const Home = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [touchActive, setTouchActive] = useState(null);

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % industries.length);
        setFade(true);
      }, 600);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const currentIndustry = useMemo(() => industries[index], [index]);

  const handleCardClick = (cardIndex) => {
    setActiveCard(cardIndex);
    setTimeout(() => setActiveCard(null), 300);
  };

  return (
    <section className="bg-[#F8FAFC] antialiased overflow-hidden w-full">

      {/* ── BANNER ── */}
      <div className="relative w-full min-h-[85vh] lg:min-h-[75vh] flex flex-col justify-between overflow-hidden bg-[#0A4D68]">

        {/* Background image — fully responsive fix */}
        <img
          src={`https://suavesol.net/wp-content/uploads/2020/04/software-it-packages-banner.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right-top sm:object-center lg:object-right z-0"
          style={{ minHeight: "100%", minWidth: "100%" }}
          loading="eager"
          fetchPriority="high"
        />

        {/* Overlay — stronger on mobile so text is always readable */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0A4D68]/92 via-[#0A4D68]/75 to-[#0A4D68]/30 sm:from-[#0A4D68]/88 sm:via-[#0A4D68]/60 sm:to-[#0A4D68]/20 lg:from-[#0A4D68]/85 lg:via-[#0A4D68]/55 lg:to-[#0A4D68]/20" />

        {/* Banner Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 pt-24 pb-20 flex-grow flex flex-col justify-center space-y-6">

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/20 border border-white/10 w-fit backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B8D9] animate-pulse" />
            <p className="text-white font-semibold tracking-widest text-xs uppercase">
              We Are Always
            </p>
          </div>

          <h2 className="text-white/70 font-medium text-base sm:text-lg tracking-wide uppercase">
            Provide Our Modern
          </h2>

          <div
            className="h-[65px] flex items-center overflow-hidden"
            style={{ perspective: "1200px" }}
          >
            {isClient && (
              <h1
                className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow"
                style={{
                  transform: fade
                    ? "scale(1) translateY(0)"
                    : "scale(0.92) translateY(20px)",
                  opacity: fade ? 1 : 0,
                  transition:
                    "transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 550ms ease-in-out",
                }}
              >
                {currentIndustry.title}
              </h1>
            )}
          </div>

          <p className="text-white/90 font-medium text-sm sm:text-base leading-relaxed max-w-xl drop-shadow-sm">
            Discover our cutting-edge fintech solutions tailored to elevate
            your financial journey. Explore our suite of services and unlock
            new possibilities.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-3">
            <Link to="/services" className="btn-primary text-sm shadow-xl shadow-black/20">
              Explore Services
            </Link>
            <Link to="/contact" className="btn-outline text-sm !text-white !border-white/45 backdrop-blur-sm hover:!bg-white/10 transition-colors">
              Contact Us
            </Link>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-2 pt-6">
            {industries.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setFade(false);
                  setTimeout(() => {
                    setIndex(i);
                    setFade(true);
                  }, 300);
                }}
                className={`h-2 rounded-full transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${i === index
                  ? "bg-white w-8 shadow-md"
                  : "bg-white/30 hover:bg-white/60 w-2"
                  }`}
                aria-label={`View ${industries[i].title}`}
              />
            ))}
          </div>
        </div>

        {/* Marquee bar */}
        <div className="relative w-full bg-[#0A4D68] py-4 overflow-hidden border-t border-white/10 z-10">
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-[#0A4D68] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-[#0A4D68] to-transparent z-10 pointer-events-none" />
          <div className="flex animate-scroll gap-8 items-center">
            {[...Array(6)].map((_, setIndex) => (
              <div
                key={setIndex}
                className="flex items-center gap-4 min-w-max px-2"
              >
                <FaStar className="text-amber-400 text-sm md:text-base" />
                <span className="text-white font-medium text-xs sm:text-sm md:text-base tracking-wide">
                  We build advanced management software solutions tailored for
                  every industry.
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── SERVICE CARDS ── */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 mt-16 md:mt-20 pb-20">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {cards.map((card, i) => {
            const isCardActive = activeCard === i || touchActive === i;

            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className={`group relative bg-white rounded-[24px] p-[30px] text-left cursor-pointer select-none overflow-hidden border flex flex-col justify-between min-h-[240px] h-full transition-all duration-400 ${isCardActive
                  ? "bg-[#0A4D68] border-[#0A4D68] text-white -translate-y-2 shadow-xl"
                  : "border-[#E2E8F0] shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:border-[#0A4D68]/20"
                  }`}
                tabIndex={0}
                role="article"
                aria-label={`${card.title} - ${card.desc}`}
                onClick={() => handleCardClick(i)}
                onTouchStart={() => setTouchActive(i)}
                onTouchEnd={() => setTouchActive(null)}
              >
                <div className="relative z-10">
                  <div className="mb-5">
                    <div
                      className={`w-[70px] h-[70px] rounded-full flex items-center justify-center transition-transform duration-400 group-hover:rotate-[10deg] ${isCardActive
                        ? "bg-white/15 text-white"
                        : "bg-[#0A4D68] text-white"
                        }`}
                    >
                      {React.cloneElement(card.icon, {
                        className: "text-2xl md:text-3xl",
                      })}
                    </div>
                  </div>

                  <h4
                    className={`text-lg font-bold tracking-tight mb-2 transition-colors duration-300 ${isCardActive ? "text-white" : "text-[#0F172A]"
                      }`}
                  >
                    {card.title}
                  </h4>

                  <p
                    className={`text-sm leading-relaxed transition-colors duration-300 ${isCardActive ? "text-white/80" : "text-[#64748B]"
                      }`}
                  >
                    {card.desc}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#0A4D68] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Home;