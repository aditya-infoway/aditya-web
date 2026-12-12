import React from "react";
import { motion } from "framer-motion";
import auto from "../assets/automobile.jpg";
import real from "../assets/real estate.jpg";
import bank from "../assets/bank.jpg";
import cloth from "../assets/clothing.jpg";
import fmg from "../assets/fmg.jpg";
import college from "../assets/college.jpg";
import hotel from "../assets/hotel erp.jpg";
import hoserp from "../assets/hoserp.jpg";
import clinic from "../assets/clinicerp.jpg";
import ScrollReveal from "./ScrollReveal";

const IndustryData = [
  { title: "Health Care Industries", img: hoserp },
  { title: "Clinic Industries", img: clinic },
  { title: "Automobile Industries", img: auto },
  { title: "Real Estate Industries", img: real },
  { title: "Finance Industries", img: bank },
  { title: "Garment Industries", img: cloth },
  { title: "FMCG Industries", img: fmg },
  { title: "Education Industries", img: college },
  { title: "Food Industries", img: hotel },
];

const Industry = () => {
  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
          
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Our Products
            </h2>
          </div>
        </ScrollReveal>

        <div className="overflow-hidden relative px-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-8 w-max py-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
          >
            {[...IndustryData, ...IndustryData].map((item, i) => (
              <div
                key={i}
                className="group w-80 shrink-0 rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl shadow-slate-200/50 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="h-56 object-cover overflow-hidden relative bg-slate-100">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6 text-center border-t border-slate-50">
                  <h3 className="text-slate-800 font-extrabold text-base tracking-tight transition-colors duration-300 group-hover:text-[#0A4D68]">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Industry;