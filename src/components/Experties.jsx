import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import com from "../assets/54787.png";
import ScrollReveal from "./ScrollReveal";

const products = [
  { title: "Premium Product" },
  { title: "Premium Product" },
  { title: "Premium Product" },
  { title: "Premium Product" },
];

const Experties = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % products.length);
        setFade(true);
      }, 600);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const currentProduct = useMemo(() => products[index], [index]);

  return (
    <section className="section-spacing w-full">
      <ScrollReveal variant="zoomIn">
        <div
          className="container-enterprise relative rounded-[30px] p-8 md:p-12 lg:p-16 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #083344, #0A4D68, #088395)",
          }}
        >
          {/* Floating circles & glow */}
          <div className="absolute top-0 left-0 w-56 h-56 bg-[#00B8D9]/20 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3 animate-float pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl translate-x-1/4 translate-y-1/4 animate-float pointer-events-none" style={{ animationDelay: "3s" }} />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#00B8D9]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 relative z-10">
            <div className="md:w-1/2 text-white">
              <div
                className="h-[40px] mb-2 flex items-center overflow-hidden"
                style={{ perspective: "1000px" }}
              >
                <h3
                  className="text-xl md:text-2xl font-semibold text-[#00B8D9]"
                  style={{
                    transform: fade ? "rotateX(0deg)" : "rotateX(90deg)",
                    opacity: fade ? 1 : 0,
                    transition:
                      "transform 600ms ease-in-out, opacity 600ms ease-in-out",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                  }}
                >
                  {currentProduct.title}
                </h3>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                Automobile Dealer Controller
              </h1>

              <p className="text-base md:text-lg mb-6 leading-relaxed text-white/90">
                India's Advanced Automobile Dealer Management Software. Sales,
                Service, aur Inventory ko ek hi smart platform par manage
                karein. Hamara premium automobile CRM specially two-wheeler &
                four-wheeler dealers ke liye design kiya gaya hai — fast, secure
                aur fully customizable.
              </p>

              <ul className="space-y-4 mb-6">
                {[
                  "Lead to Delivery Management",
                  "Workshop & Job Card System",
                  "Inventory & Spare Parts Control",
                  "Customer Follow-ups & Service Reminders",
                  "Cloud-based, Mobile Friendly",
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-4 group">
                    <span className="w-1 h-6 bg-[#00B8D9] group-hover:h-8 transition-all duration-300 mt-1 rounded-full shrink-0" />
                    <span className="group-hover:text-[#00B8D9] transition-colors duration-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="font-semibold text-lg md:text-xl mb-6 text-[#00B8D9]/90">
                Grow Faster. Work Smarter. Manage Everything.
              </p>
            </div>

            <div className="md:w-1/2 w-full flex flex-col items-center gap-6">
              <div className="relative w-full max-w-lg">
                <div
                  className="absolute inset-4 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}
                />
                <img
                  src={com}
                  alt="Automobile CRM"
                  className="relative w-full h-auto object-cover rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.3)] transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#00B8D9]/30 to-transparent blur-xl opacity-60 pointer-events-none" />
              </div>

              <div className="w-full flex justify-center">
                <Link
                  to="https://autobook.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-white text-[#0A4D68] font-bold px-10 py-3.5 rounded-full border-2 border-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] hover:bg-[#00B8D9] hover:text-white hover:border-[#00B8D9] group"
                >
                  <span>Explore</span>
                  <svg
                    className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default Experties;
