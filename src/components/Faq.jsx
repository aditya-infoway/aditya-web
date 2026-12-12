import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const faqItems = [
  {
    question: "What services do you offer?",
    answer:
      "We provide custom software development, CRM & ERP solutions, and web-based business applications.",
  },
  {
    question: "Which industries do you serve?",
    answer:
      "We serve Automobile, Real Estate, Co-operative Credit Societies, and B2B/B2C businesses.",
  },
  {
    question: "Do you develop customized software?",
    answer:
      "Yes, we build 100% customized software based on your business requirements.",
  },
  {
    question: "Do you provide support after delivery?",
    answer:
      "Yes, we offer ongoing maintenance, updates, and technical support.",
  },
  {
    question: "When was Aditya Infoway established?",
    answer: "Aditya Infoway was established in 2019.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-spacing bg-[#F8FAFC]">
      <div className="container-enterprise max-w-3xl text-center">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-heading mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-[#64748B] section-subheading">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking as its layout. It is a
            long established fact that a reader.
            </p>
          </div>
        </ScrollReveal>

        <motion.div
          className="space-y-4 text-left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8 },
                  },
                }}
                className={`rounded-[18px] bg-white border overflow-hidden transition-all duration-300 mb-[15px] cursor-pointer ${
                  isOpen
                    ? "border-transparent shadow-[0_0_0_1px_#00B8D9,0_15px_40px_rgba(0,184,217,0.1)]"
                    : "border-[#E2E8F0] shadow-sm hover:border-[#00B8D9] hover:shadow-md"
                }`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center p-5 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-[#0A4D68] pr-4">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-[#00B8D9] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 md:px-6 pb-5 md:pb-6 text-[#64748B] leading-relaxed border-t border-[#E2E8F0]/60 pt-4">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Faq;
