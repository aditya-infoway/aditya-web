import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reviews = [
  {
    name: "Rajendra Tesre",
    role: "Automobile Dealership Owner",
    review:
      "The automobile dealer software from Aditya Infoway has completely streamlined our sales, service, and inventory operations. The job card system, customer follow-ups, and service reminders have significantly improved our efficiency and repeat business.",
    rating: 5,
    industry: "Automobile",
  },
  {
    name: "Shri Estate Team",
    role: "Real Estate Broker",
    review:
      "Aditya Infoway's real estate CRM has made lead management and customer tracking extremely easy. Property-wise records, automated follow-ups, and payment tracking have helped our team close deals faster.",
    rating: 5,
    industry: "Real Estate",
  },
  {
    name: "Suresh Makwana Sir",
    role: "Co-Operative Credit Society Director",
    review:
      "The co-operative banking software provided by Aditya Infoway is secure, reliable, and easy to use. Member account management, loan processing, and detailed reporting are now faster and more accurate.",
    rating: 5,
    industry: "Banking",
  },
  {
    name: "Multi-Brand Workshop Owner",
    role: "Automobile Workshop Owner",
    review:
      "Aditya Infoway's workshop management software has made our multi-brand service operations highly efficient. Job cards, spare parts tracking, service history, and billing are now managed in one smooth system. It has reduced manual work, improved turnaround time, and increased customer satisfaction.",
    rating: 5,
    industry: "Automobile Service",
  },
];

const Reviews = () => {
  const [index, setIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [starAnim, setStarAnim] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w >= 1024) setCardsPerView(3);
      else if (w >= 768) setCardsPerView(2);
      else setCardsPerView(1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStarAnim(true);
      setIndex((prev) => (prev + cardsPerView) % reviews.length);
      setTimeout(() => setStarAnim(false), 600);
    }, 4000);
    return () => clearInterval(interval);
  }, [cardsPerView]);

  const visibleReviews = Array.from({ length: cardsPerView }, (_, i) =>
    reviews[(index + i) % reviews.length]
  );

  const goPrev = () =>
    setIndex(
      (prev) => (prev - cardsPerView + reviews.length) % reviews.length
    );

  const goNext = () =>
    setIndex((prev) => (prev + cardsPerView) % reviews.length);

  return (
    <section className="section-spacing bg-[#F8FAFC] overflow-hidden">
      <div className="container-enterprise">
        <ScrollReveal>
          <div className="section-header text-center">
            <h2 className="section-heading mb-4">
              <span className="text-[#0A4D68]">Client</span> Reviews
            </h2>
            <p className="text-[#64748B] text-lg max-w-2xl mx-auto section-subheading">
              Hear from businesses who transformed their operations with our
              solutions
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-[1320px] mx-auto">
          <div className="min-h-[440px] relative">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={index}
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -60, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 absolute w-full top-0 left-0"
              >
                {visibleReviews.map((review, i) => (
                  <div
                    key={`${review.name}-${i}`}
                    className="relative bg-white rounded-[24px] p-[30px] md:p-[35px] border border-[#E2E8F0] transition-all duration-400 flex flex-col items-center text-center min-h-[400px] shadow-[0_15px_40px_rgba(0,0,0,0.06)]"
                    onMouseEnter={() => setHoveredCard(i)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={{
                      transform:
                        hoveredCard === i
                          ? "translateY(-8px)"
                          : "translateY(0)",
                      boxShadow:
                        hoveredCard === i
                          ? "0 25px 50px rgba(10,77,104,0.12)"
                          : "0 15px 40px rgba(0,0,0,0.06)",
                      borderColor:
                        hoveredCard === i ? "#0A4D6840" : "#E2E8F0",
                    }}
                  >
                    <Quote
                      className="absolute top-5 right-5 w-9 h-9 text-[#0A4D68]/15"
                      strokeWidth={1.5}
                    />

                    <div className="relative z-10 flex flex-col items-center h-full w-full">
                      <div
                        className={`w-16 h-16 rounded-full bg-[#0A4D68] flex items-center justify-center text-white font-bold text-2xl mb-5 transition-all duration-500 ${
                          hoveredCard === i ? "scale-110 shadow-lg" : ""
                        }`}
                      >
                        {review.name.charAt(0)}
                      </div>

                      <div className="mb-4">
                        <h4 className="font-bold text-[#0F172A] text-lg md:text-xl mb-1">
                          {review.name}
                        </h4>
                        <p className="text-sm text-[#64748B]">{review.role}</p>
                      </div>

                      <div className="flex-1 min-h-[120px] w-full px-1 mb-4 overflow-hidden">
                        <p className="text-[#64748B] text-sm md:text-base leading-relaxed italic line-clamp-6">
                          "{review.review}"
                        </p>
                      </div>

                      <div className="flex justify-center gap-1 mt-auto">
                        {[...Array(review.rating)].map((_, si) => (
                          <svg
                            key={si}
                            className={`w-5 h-5 text-amber-400 fill-current transition-all duration-300 ${
                              starAnim || hoveredCard === i
                                ? "scale-110"
                                : "scale-100"
                            }`}
                            style={{ transitionDelay: `${si * 50}ms` }}
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center items-center gap-6 mt-6">
            <button
              onClick={goPrev}
              className="w-12 h-12 rounded-full border border-[#0A4D68] bg-[#0A4D68] text-white flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-[#0A4D68] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)] active:scale-95"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={goNext}
              className="w-12 h-12 rounded-full border border-[#0A4D68] bg-[#0A4D68] text-white flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-[#0A4D68] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)] active:scale-95"
              aria-label="Next review"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
