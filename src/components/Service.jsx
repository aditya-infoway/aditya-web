import React from "react";
import { motion } from "framer-motion";

const Service = () => {

  const topImage = "/src/assets/SERVICE.png"; 
  const services = [
    { title: "Web Development", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=70" },
    { title: "Mobile App Development", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=70" },
    { title: "AI & ML Solutions", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=70" },
    { title: "Blockchain Development", img: "https://images.unsplash.com/photo-1640161704729-cbe966a08476?auto=format&fit=crop&w=900&q=70" },
    { title: "UI/UX Design", img: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=70" },
    { title: "Digital Marketing", img: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=900&q=70" },
  ];

  return (


      
    
    <section className="py-20 bg-gray-50">
 
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-3xl font-bold text-center mb-12 text-[#013b4f]"
        >
          Our Services
        </motion.h2>

       
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="relative h-80 rounded-xl overflow-hidden shadow-lg cursor-pointer"
            >
              <motion.img
                src={service.img}
                alt={service.title}
                loading="lazy"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4 }}
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-sm opacity-90">
                  Scalable, secure and future-ready solutions.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      
       <div className="flex justify-center mt-12">
     <motion.button
      className="relative inline-flex items-center gap-3 px-6 py-3"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {/* Morphing Outline */}
      <motion.span
        className="absolute left-0 top-1/2 border-2 border-black rounded-full -translate-y-1/2 z-0 cursor-pointer"
        variants={{
          rest: {
            width: 38,
            height: 38,
          },
          hover: {
            width: "100%",
            height: "100%",
          },
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />

      {/* Arrow */}
      <motion.img
        src="https://cdn-fipmk.nitrocdn.com/VkoJFZotaURYHirANFrBmvNfrWzUIoAd/assets/images/optimized/rev-79f41a4/www.vrinsofts.com/wp-content/themes/vrinsofts/assets/images/icon_long_arrow_blue.svg"
        alt="arrow"
        className="w-6 h-3 relative z-10 cursor-pointer"
        variants={{
          rest: { x: 0 },
          hover: { x: 6 },
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* Text */}
      <span className="relative z-10 font-medium text-black cursor-pointer">
        Explore Services
      </span>
    </motion.button>
    </div>
      </div>
    </section>
  );
};

export default Service;
