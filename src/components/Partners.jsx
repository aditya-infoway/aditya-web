import React from "react";
import logo1 from "/src/assets/Logo/1757412677Web-logo.png";
import logo2 from "/src/assets/Logo/HB Logo.png";
import logo3 from "/src/assets/Logo/HOG LOGO CDR.png";
import logo4 from "/src/assets/Logo/images (1).png";
import logo5 from "/src/assets/Logo/JALPOOREE_CHANNEL_LATTER_LOGO_1_1_1.png";
import logo6 from "/src/assets/Logo/KEDILA_FASHION_LOGO.png";
import logo7 from "/src/assets/Logo/logo.png";
import logo8 from "/src/assets/Logo/logo1.png";
import logo9 from "/src/assets/Logo/PUBLIC HELP LOGO.png";
import logo10 from "/src/assets/Logo/tf logo.png";
import logo11 from "/src/assets/Logo/zinc_logo.png";
import ScrollReveal from "./ScrollReveal";

const partners = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
  logo8,
  logo9,
  logo10,
  logo11,
];

const Partners = () => {
  return (
    <section className="section-spacing bg-white overflow-hidden">
      <div className="container-enterprise">
        <ScrollReveal>
          <div className="section-header text-center">
            <h2 className="section-heading mb-4">
              Our Trusted Partners
            </h2>
            <p className="text-[#64748B] font-medium max-w-3xl mx-auto section-subheading">
              We build strong partnerships with technology providers, cloud
              platforms, and industry-focused businesses to deliver reliable and
              scalable software solutions. Our collaborations help us provide
              secure, high-performance CRM, ERP, and web applications that
              support seamless digital operations and long-term business growth.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee gap-8 px-6">
            {[...partners, ...partners].map((logo, index) => (
              <div
                key={index}
                className="group flex items-center justify-center min-w-[180px] bg-white rounded-[18px] p-[30px] border border-[#E2E8F0] shadow-sm transition-all duration-400 hover:scale-105 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:border-[#00B8D9]/30"
              >
                <img
                  src={logo}
                  alt="Partner Logo"
                  className="h-14 object-contain grayscale group-hover:grayscale-0 transition-all duration-400"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
