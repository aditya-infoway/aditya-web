import { useEffect, useRef, useState } from "react";
import {
  FaRocket,
  FaUsers,
  FaLaptopCode,
  FaShieldAlt,
  FaCloud,
  FaMobileAlt,
  FaCogs,
  FaCheckCircle,
  FaChevronRight,
  FaBuilding,
  FaLightbulb,
  FaHandshake,
  FaAward,
  FaGlobe,
  FaChartLine,
  FaProjectDiagram,
  FaStar,
  FaBullseye,
} from "react-icons/fa";
import { SiReact, SiNextdotjs, SiLaravel, SiNodedotjs, SiPhp, SiFlutter, SiAndroid, SiIos, SiAmazon, SiDocker, SiMysql, SiMongodb } from "react-icons/si";
import ScrollReveal from "../components/ScrollReveal";
import Footer from "../components/Footer";

const Counter = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const duration = 1600;
          const step = Math.max(1, Math.ceil(end / (duration / 16)));

          const timer = setInterval(() => {
            current += step;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(current);
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Dots = ({ count = 18 }) => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="absolute rounded-full bg-blue-500/10 animate-pulse"
        style={{
          width: `${Math.random() * 10 + 4}px`,
          height: `${Math.random() * 10 + 4}px`,
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          animationDuration: `${Math.random() * 4 + 4}s`,
        }}
      />
    ))}
  </div>
);

const About = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const stats = [
    { n: 50, s: "+", l: "Projects Delivered" },
    { n: 30, s: "+", l: "Happy Clients" },
    { n: 5, s: "+", l: "Years Experience" },
    { n: 10, s: "+", l: "Tech Experts" },
  ];

  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      desc: "Responsive business websites, portals, and web applications built for performance.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Apps",
      desc: "Native and cross-platform mobile apps for Android and iOS.",
    },
    {
      icon: <FaCogs />,
      title: "Custom Software",
      desc: "Tailored CRM, ERP, and internal tools for business automation.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      desc: "Scalable deployment, hosting, and cloud architecture support.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Security Focused",
      desc: "Built with strong security practices and stable architecture.",
    },
    {
      icon: <FaChartLine />,
      title: "Growth Ready",
      desc: "Solutions designed to grow with your operations and users.",
    },
  ];

  const technologies = [
    { name: "React", icon: <SiReact />, color: "#61DAFB" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "#111827" },
    { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20" },
    { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
    { name: "PHP", icon: <SiPhp />, color: "#777BB4" },
    { name: "Flutter", icon: <SiFlutter />, color: "#02569B" },
    { name: "Android", icon: <SiAndroid />, color: "#3DDC84" },
    { name: "iOS", icon: <SiIos />, color: "#111827" },
    { name: "AWS", icon: <SiAmazon />, color: "#FF9900" },
    { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
    { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
    { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  ];

  const timeline = [
    { year: "2019", title: "Company Founded", icon: <FaBuilding /> },
    { year: "2020", title: "First Enterprise Clients", icon: <FaHandshake /> },
    { year: "2021", title: "Mobile Division Started", icon: <FaMobileAlt /> },
    { year: "2022", title: "100+ Deliverables", icon: <FaAward /> },
    { year: "2023", title: "Cloud Expansion", icon: <FaCloud /> },
    { year: "2026", title: "AI + SaaS Focus", icon: <FaRocket /> },
  ];

  const process = [
    { step: "01", label: "Discovery", icon: <FaLightbulb /> },
    { step: "02", label: "Planning", icon: <FaProjectDiagram /> },
    { step: "03", label: "Design", icon: <FaCogs /> },
    { step: "04", label: "Development", icon: <FaLaptopCode /> },
    { step: "05", label: "Testing", icon: <FaCheckCircle /> },
    { step: "06", label: "Launch", icon: <FaRocket /> },
  ];

  const values = [
    { icon: <FaLightbulb />, label: "Innovation", desc: "Fresh ideas with practical execution." },
    { icon: <FaHandshake />, label: "Trust", desc: "Clear communication and reliable delivery." },
    { icon: <FaAward />, label: "Quality", desc: "We focus on clean, maintainable work." },
    { icon: <FaUsers />, label: "Collaboration", desc: "We work closely with every client." },
  ];

  const testimonials = [
    {
      name: "Suresh Agarwal",
      company: "AutoDrive India",
      text: "Aditya Infoway transformed our dealership operations with a custom CRM.",
    },
    {
      name: "Kavita Singh",
      company: "Dreamhomes Realty",
      text: "Their portal exceeded expectations in design and performance.",
    },
    {
      name: "Deepak Verma",
      company: "Credit Society Ltd",
      text: "They delivered a stable ERP solution that simplified our workflow.",
    },
  ];

  useEffect(() => {
    const t = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(t);
  }, [testimonials.length]);

  return (
    <div className="about-root bg-white text-slate-900 overflow-x-hidden">
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-184px * 12)); }
        }
        .tech-slider-track {
          display: flex;
          width: calc(184px * 36);
          animation: scroll 25s linear infinite;
        }
        .tech-slider-container:hover .tech-slider-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center border-b border-blue-100 bg-white">
        <Dots count={22} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.06),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.06),transparent_35%)]" />

        <div className="container-enterprise relative z-10 py-12 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <ScrollReveal variant="fadeLeft">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-100 bg-blue-50/50 text-[#0A4D68] text-sm font-semibold mb-5 shadow-sm">
                  <FaStar className="text-blue-600 animate-spin" style={{ animationDuration: '4s' }} />
                  About Aditya Infoway
                </div>

                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 tracking-tight">
                  Modern software built for{" "}
                  <span className="text-[#0A4D68] relative inline-block after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-full after:h-2 after:bg-blue-100/60 after:-z-10">
                    business growth
                  </span>
                </h1>

                <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
                  We build web, mobile, and cloud solutions that help startups and established companies
                  improve operations, serve customers better, and scale with confidence.
                </p>

                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A4D68] text-white font-semibold transition-all duration-300 transform hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                  >
                    Get Started <FaChevronRight className="text-sm" />
                  </a>
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-blue-200 bg-white text-[#0A4D68] font-semibold transition-all duration-300 transform hover:bg-blue-50 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0"
                  >
                    View Work
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.l} className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 group">
                      <div className="text-2xl font-extrabold text-[#0A4D68] transform group-hover:scale-105 transition-transform duration-300">
                        <Counter end={stat.n} suffix={stat.s} />
                      </div>
                      <div className="mt-1 text-xs text-slate-600 group-hover:text-slate-900 transition-colors font-medium">{stat.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fadeRight" delay={0.1}>
              <div className="relative p-2">
                <div className="grid grid-cols-2 gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
                    alt="Modern software development workspace"
                    className="rounded-2xl w-full h-[180px] object-cover shadow-sm hover:scale-[1.03] hover:shadow-lg transition-all duration-500"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                    alt="Team working on technology solutions"
                    className="rounded-2xl w-full h-[180px] object-cover shadow-sm hover:scale-[1.03] hover:shadow-lg transition-all duration-500 mt-6"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80"
                    alt="Developer coding on screen"
                    className="rounded-2xl w-full h-[180px] object-cover shadow-sm hover:scale-[1.03] hover:shadow-lg transition-all duration-500 -mt-6"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
                    alt="Technology and development environment"
                    className="rounded-2xl w-full h-[180px] object-cover shadow-sm hover:scale-[1.03] hover:shadow-lg transition-all duration-500"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="py-16 bg-slate-50 border-b border-blue-50">
        <div className="container-enterprise max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal variant="fadeLeft">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">Who We Are</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                A focused software partner for modern businesses
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed text-base">
                Aditya Infoway delivers custom CRM, ERP, web applications, and mobile apps with a clean
                process and practical engineering. Our approach is built around clarity, speed, and long-term support.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Business-focused software architecture.",
                  "Modern UI with responsive layouts.",
                  "Support for web, mobile, and cloud.",
                  "Reliable delivery with transparent communication.",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-slate-700 group">
                    <FaCheckCircle className="text-[#0A4D68] shrink-0 transform group-hover:scale-110 transition-transform duration-300" />
                    <span className="font-medium text-sm transition-colors group-hover:text-slate-900">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeRight" delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
              <div className="rounded-2xl overflow-hidden border border-blue-50 bg-white shadow-sm hover:shadow-xl transition-all duration-500 group">
                <img
                  src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
                  alt="Team discussion in office"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 filter grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-blue-50 bg-white shadow-sm hover:shadow-xl transition-all duration-500 sm:mt-6 group">
                <img
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80"
                  alt="Code on laptop screen"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 filter grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-blue-50 bg-white shadow-sm hover:shadow-xl transition-all duration-500 sm:-mt-6 group">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
                  alt="Productive tech team"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 filter grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-blue-50 bg-white shadow-sm hover:shadow-xl transition-all duration-500 group">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
                  alt="Professional collaboration"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 filter grayscale group-hover:grayscale-0"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. PURPOSE (MISSION, VISION, GOALS) */}
      <section className="py-16 bg-white border-b border-slate-50">
        <div className="container-enterprise max-w-7xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">Purpose</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                Mission, Vision & Goals
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Mission",
                icon: <FaBullseye />,
                text: "Deliver innovative, reliable software that solves real business problems.",
              },
              {
                title: "Vision",
                icon: <FaGlobe />,
                text: "Become a trusted technology partner for businesses across markets.",
              },
              {
                title: "Goals",
                icon: <FaChartLine />,
                text: "Build scalable products, strengthen client relationships, and drive measurable results.",
              },
            ].map((item) => (
              <ScrollReveal key={item.title} variant="fadeUp">
                <div className="group h-full rounded-2xl border border-blue-50 bg-slate-50 p-6 shadow-sm hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-500 relative overflow-hidden flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-[#0A4D68] text-white flex items-center justify-center text-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-sm">
                    {item.icon}
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed group-hover:text-slate-900 transition-colors">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="py-16 bg-slate-50">
        <div className="container-enterprise max-w-7xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">What Drives Us</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                Core Values
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {values.map((value, i) => {
              const isEven = i % 2 === 0;
              return (
                <ScrollReveal key={value.label} variant="fadeUp" delay={i * 0.05}>
                  <div
                    className={`h-full flex flex-col justify-between rounded-2xl p-6 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border-b-4 ${isEven
                      ? "bg-white border-blue-100 hover:border-b-[#0A4D68] border-r-4 border-r-blue-100/40"
                      : "bg-gradient-to-br from-blue-50/50 to-white border-blue-200 hover:border-b-blue-600 border-r-4 border-r-[#0A4D68]/10"
                      }`}
                  >
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transform group-hover:scale-105 transition-all duration-300 shadow-sm mb-4 ${isEven
                        ? "bg-blue-50 text-[#0A4D68] group-hover:bg-[#0A4D68] group-hover:text-white"
                        : "bg-blue-100 text-blue-900 group-hover:bg-blue-600 group-hover:text-white"
                        }`}>
                        {value.icon}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{value.label}</h3>
                      <p className="mt-2 text-slate-600 leading-relaxed text-sm">{value.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SERVICES */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="container-enterprise max-w-7xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">What We Do</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                Services Built for Growth
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} variant="fadeUp" delay={i * 0.05}>
                <div className="group rounded-2xl border border-blue-50 bg-slate-50 p-6 shadow-sm hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-500 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-100/50 text-[#0A4D68] flex items-center justify-center text-xl group-hover:bg-[#0A4D68] group-hover:text-white transition-all duration-300 shadow-sm transform group-hover:scale-105">
                      {service.icon}
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 tracking-tight">{service.title}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed text-xs">{service.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-[#0A4D68] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    LEARN MORE <FaChevronRight className="ml-1 text-[9px] transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY SMOOTH AUTO-SLIDER SECTION */}
      <section className="py-14 bg-slate-50 border-y border-slate-100 overflow-hidden">
        <div className="container-enterprise max-w-7xl mx-auto px-4 mb-8">
          <ScrollReveal variant="fadeUp">
            <div className="text-center">
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">Tech Stack</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                Technologies We Use
              </h2>
            </div>
          </ScrollReveal>
        </div>

        <div className="tech-slider-container relative w-full overflow-hidden flex items-center py-2">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          <div className="tech-slider-track gap-6">
            {[...technologies, ...technologies, ...technologies].map((tech, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[160px] rounded-2xl border border-blue-50 bg-white p-4 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group"
              >
                <div
                  className="mx-auto w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 shadow-sm"
                  style={{ backgroundColor: tech.color }}
                >
                  {tech.icon}
                </div>
                <p className="mt-3 font-bold text-slate-800 text-xs tracking-wide">{tech.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMPANY TIMELINE SECTION */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="container-enterprise max-w-7xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-12">
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">Our Journey</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                Company Timeline
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative mt-8 max-w-4xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-blue-100 hidden md:block" />

            <div className="space-y-8 relative">
              {timeline.map((item, i) => (
                <ScrollReveal key={item.year} variant={i % 2 === 0 ? "fadeLeft" : "fadeRight"}>
                  <div className={`flex flex-col md:flex-row items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                    <div className="w-full md:w-1/2 flex justify-center md:justify-end px-4">
                      <div className={`w-full md:max-w-md p-5 rounded-2xl border border-blue-50 bg-slate-50 shadow-sm hover:shadow-md transition-all duration-300 ${i % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                        <span className="text-xs font-black text-[#0A4D68] bg-blue-50 px-2.5 py-1 rounded-md">{item.year}</span>
                        <h4 className="text-base font-bold text-slate-900 mt-2">{item.title}</h4>
                      </div>
                    </div>

                    <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white bg-[#0A4D68] text-white flex items-center justify-center text-xs shadow-sm hidden md:flex z-10">
                      {item.icon}
                    </div>

                    <div className="w-full md:w-1/2 hidden md:block" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. DEVELOPMENT PROCESS */}
      <section className="py-16 bg-slate-50">
        <div className="container-enterprise max-w-7xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-12">
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">How We Work</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                Development Process
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {process.map((step, i) => (
              <ScrollReveal key={step.step} variant="fadeUp" delay={i * 0.05}>
                <div className="rounded-2xl border border-blue-50 bg-white p-5 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group relative">
                  <div className="absolute top-2 right-3 text-2xl font-black text-slate-100 group-hover:text-blue-50/50 transition-colors pointer-events-none select-none">
                    {step.step}
                  </div>
                  <div className="mx-auto w-12 h-12 rounded-xl bg-blue-50 text-[#0A4D68] flex items-center justify-center text-lg transform group-hover:scale-105 group-hover:bg-[#0A4D68] group-hover:text-white transition-all duration-300 shadow-sm">
                    {step.icon}
                  </div>
                  <div className="mt-4 text-[#0A4D68] text-[10px] font-bold tracking-wider">STEP {step.step}</div>
                  <p className="mt-0.5 font-bold text-slate-900 text-sm">{step.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="container-enterprise max-w-4xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <div className="text-center mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-[#0A4D68] bg-blue-100/50 px-3 py-1 rounded-md">Testimonials</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 tracking-tight">
                What Our Clients Say
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative min-h-[160px] flex items-center justify-center">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className={`absolute inset-x-0 top-0 transition-all duration-700 transform flex flex-col items-center text-center ${idx === activeTestimonial
                  ? "opacity-100 translate-x-0 scale-100 z-10"
                  : "opacity-0 translate-x-6 scale-95 pointer-events-none"
                  }`}
              >
                <p className="text-lg text-slate-700 italic max-w-2xl font-medium leading-relaxed">
                  "{item.text}"
                </p>
                <h5 className="mt-4 text-base font-bold text-slate-900">{item.name}</h5>
                <span className="text-xs font-semibold text-[#0A4D68] bg-blue-50 px-2.5 py-0.5 rounded mt-1">{item.company}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === activeTestimonial ? "bg-[#0A4D68] w-5" : "bg-slate-200 hover:bg-slate-300"
                  }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA SECTION */}
      <section className="relative py-20 overflow-hidden bg-[#0A4D68] text-white">
        <Dots count={16} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent pointer-events-none" />
        <div className="container-enterprise relative z-10 text-center max-w-5xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Ready to build something better?
            </h2>
            <p className="mt-4 text-blue-100 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Let’s turn your idea into a clean, modern, and scalable digital product.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0A4D68] font-bold shadow-md hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Schedule Consultation
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/30 bg-transparent text-white font-bold backdrop-blur-sm hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Contact Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;