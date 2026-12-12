import React, { useState } from "react";
import { 
  Building2, 
  HeartPulse, 
  CreditCard, 
  ShoppingBag, 
  Truck, 
  GraduationCap, 
  Smartphone, 
  Cloud, 
  Factory, 
  Leaf,
  BarChart3,
  Shield,
  Cpu,
  Zap,
  Users,
  Target,
  CheckCircle,
  ArrowRight,
  Globe,
  TrendingUp,
  Landmark, 
  ShoppingCart,

} from "lucide-react";

import { motion } from "framer-motion";
import Footer from "../components/Footer";

const industries = [
  {
    id: 1,
    name: "Healthcare",
    description: "Digital solutions for hospitals, clinics, and healthcare providers to improve patient care and operational efficiency.",
    icon: <HeartPulse className="w-8 h-8" />,
    color: "from-red-500 to-pink-600",
    services: [
      "Telemedicine Platforms",
      "EHR/EMR Systems",
      "Patient Management",
      "Healthcare Analytics"
    ],
    caseStudies: 12,
    stats: "98% client satisfaction",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Finance & Banking",
    description: "Secure financial technology solutions for banks, fintech companies, and investment firms.",
    icon: <CreditCard className="w-8 h-8" />,
    color: "from-emerald-500 to-green-600",
    services: [
      "Mobile Banking Apps",
      "Payment Gateways",
      "Risk Management Systems",
      "Investment Platforms"
    ],
    caseStudies: 8,
    stats: "$2B+ transactions processed",
    image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Retail & E-commerce",
    description: "End-to-end commerce solutions for online retailers, marketplaces, and brick-and-mortar stores.",
    icon: <ShoppingBag className="w-8 h-8" />,
    color: "from-blue-500 to-indigo-600",
    services: [
      "E-commerce Platforms",
      "Inventory Management",
      "POS Systems",
      "Customer Analytics"
    ],
    caseStudies: 15,
    stats: "300% avg. sales growth",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Logistics & Supply Chain",
    description: "Advanced logistics software for optimizing supply chain operations and delivery networks.",
    icon: <Truck className="w-8 h-8" />,
    color: "from-orange-500 to-amber-600",
    services: [
      "Fleet Management",
      "Route Optimization",
      "Warehouse Management",
      "Real-time Tracking"
    ],
    caseStudies: 9,
    stats: "45% operational efficiency gain",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Education & EdTech",
    description: "Innovative learning platforms and management systems for educational institutions.",
    icon: <GraduationCap className="w-8 h-8" />,
    color: "from-purple-500 to-violet-600",
    services: [
      "Learning Management Systems",
      "Virtual Classrooms",
      "Student Portals",
      "Assessment Tools"
    ],
    caseStudies: 11,
    stats: "1M+ students reached",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Technology & SaaS",
    description: "Custom software solutions for tech companies, startups, and SaaS providers.",
    icon: <Cpu className="w-8 h-8" />,
    color: "from-cyan-500 to-blue-600",
    services: [
      "SaaS Products",
      "API Development",
      "Cloud Infrastructure",
      "DevOps Solutions"
    ],
    caseStudies: 18,
    stats: "99.9% uptime guarantee",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Manufacturing",
    description: "Industry 4.0 solutions for smart factories, production lines, and quality control.",
    icon: <Factory className="w-8 h-8" />,
    color: "from-gray-600 to-gray-800",
    services: [
      "IoT Integration",
      "Production Monitoring",
      "Quality Management",
      "Supply Chain Optimization"
    ],
    caseStudies: 7,
    stats: "60% production increase",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Sustainability & Green Tech",
    description: "Digital solutions for environmental monitoring, renewable energy, and sustainable operations.",
    icon: <Leaf className="w-8 h-8" />,
    color: "from-green-500 to-emerald-600",
    services: [
      "Energy Management",
      "Carbon Tracking",
      "Sustainable Supply Chain",
      "Environmental Monitoring"
    ],
    caseStudies: 6,
    stats: "40% carbon footprint reduction",
    image: "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&w=800&q=80"
  }
];

const industryStats = [
  { value: "25+", label: "Industries Served", icon: <Building2 className="w-6 h-6" />, color: "from-blue-500 to-cyan-500" },
  { value: "200+", label: "Industry Projects", icon: <Target className="w-6 h-6" />, color: "from-purple-500 to-pink-500" },
  { value: "98%", label: "Client Retention", icon: <CheckCircle className="w-6 h-6" />, color: "from-emerald-500 to-green-500" },
  { value: "50+", label: "Expert Consultants", icon: <Users className="w-6 h-6" />, color: "from-orange-500 to-amber-500" }
];

const caseStudies = [
  {
    id: 1,
    industry: "Healthcare",
    icon: <HeartPulse className="w-5 h-5 text-red-600" />,
    title: "Hospital Management Transformation",
    result: "Reduced patient wait times by 60%",
    color: "bg-red-50 border-red-200"
  },
  {
    id: 2,
    industry: "Finance",
    icon: <Landmark className="w-5 h-5 text-emerald-600" />,
    title: "Digital Banking Platform",
    result: "$500M+ in mobile transactions",
    color: "bg-emerald-50 border-emerald-200"
  },
  {
    id: 3,
    industry: "Retail",
    icon: <ShoppingCart className="w-5 h-5 text-blue-600" />,
    title: "Omnichannel Retail Solution",
    result: "300% online sales growth",
    color: "bg-blue-50 border-blue-200"
  },
  {
    id: 4,
    industry: "Logistics",
    icon: <Truck className="w-5 h-5 text-amber-600" />,
    title: "Supply Chain Optimization",
    result: "45% operational efficiency gain",
    color: "bg-amber-50 border-amber-200"
  }
];

const Industries = () => {
  const [hoveredIndustry, setHoveredIndustry] = useState(null);
  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50 border-b border-gray-200">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(1,59,79,0.03)_25%,rgba(1,59,79,0.03)_50%,transparent_50%,transparent_75%,rgba(1,59,79,0.03)_75%)] bg-[length:20px_20px]" />
        
        <div className="relative container-enterprise section-spacing">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-[#013b4f] text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-[#013b4f] rounded-full"></span>
              INDUSTRY EXPERTISE
            </div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#013b4f] mb-6 "
            >
              Industry-Specific
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#013b4f] to-[#013b4f]">
                Solutions
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-10"
            >
              Tailored digital solutions for your industry's unique challenges and opportunities
            </motion.p>
          </motion.div>

          {/* Industry Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
          >
            {industryStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`inline-flex p-3 mb-3 bg-gradient-to-br ${stat.color} rounded-xl`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="font-medium text-gray-900">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Industries Grid */}
      <section className="section-spacing">
      <div className="container-enterprise">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Industries We Serve
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Deep industry knowledge combined with technical expertise to deliver impactful solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {industries.map((industry, index) => (
            <motion.button
              key={industry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndustry(industry.id)}
              onMouseLeave={() => setHoveredIndustry(null)}
              onClick={() => setSelectedIndustry(industry)}
              className={`relative p-6 rounded-2xl text-left transition-all duration-300 ${
                selectedIndustry.id === industry.id
                  ? "bg-white shadow-xl border-2 border-[#013b4f]"
                  : "bg-white border border-gray-200 hover:shadow-lg hover:border-gray-300"
              }`}
            >
              {/* Industry Icon */}
              <div className={`inline-flex p-3 mb-4 bg-gradient-to-br ${industry.color} rounded-xl`}>
                <div className="text-white">{industry.icon}</div>
              </div>

              {/* Industry Name */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {industry.name}
              </h3>

              {/* Case Studies */}
              <div className="flex items-center gap-2 mb-3">
                <div className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                  {industry.caseStudies} case studies
                </div>
                <div className="text-sm text-gray-500">{industry.stats}</div>
              </div>

              {/* Hover Arrow */}
              {hoveredIndustry === industry.id && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="absolute top-6 right-6 text-[#013b4f]"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              )}

              {/* Selected Indicator */}
              {selectedIndustry.id === industry.id && (
                <div className="absolute top-6 right-6 w-3 h-3 bg-[#013b4f] rounded-full"></div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Selected Industry Details */}
        <motion.div
          key={selectedIndustry.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Industry Content */}
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className={`inline-flex p-3 bg-gradient-to-br ${selectedIndustry.color} rounded-xl`}>
                  <div className="text-white">{selectedIndustry.icon}</div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedIndustry.name}</h3>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="px-3 py-1 bg-blue-50 text-[#013b4f] text-sm font-medium rounded-full">
                      {selectedIndustry.caseStudies} case studies
                    </div>
                    <div className="text-sm text-gray-600">{selectedIndustry.stats}</div>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                {selectedIndustry.description}
              </p>

              <div className="space-y-4 mb-8">
                <h4 className="text-lg font-semibold text-gray-900">Our Services for {selectedIndustry.name}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedIndustry.services.map((service, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300"
                    >
                      <div className="w-2 h-2 bg-[#013b4f] rounded-full"></div>
                      <span className="text-gray-800">{service}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-[#013b4f] text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  View Case Studies
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-[#013b4f] font-medium rounded-lg border-2 border-[#013b4f] hover:bg-blue-50 transition-all duration-300"
                >
                  Download Industry Report
                </motion.button>
              </div>
            </div>

            {/* Industry Image */}
            <div className="relative h-64 md:h-auto overflow-hidden">
              <img
                src={selectedIndustry.image}
                alt={selectedIndustry.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${selectedIndustry.color} opacity-20`} />
              
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                <div className="text-white">
                  <div className="text-sm font-medium mb-2">Featured Solution</div>
                  <h4 className="text-xl font-bold mb-2">Digital Transformation for {selectedIndustry.name}</h4>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>Proven Results</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      <span>Industry Compliant</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      </section>

      {/* Case Studies Section */}
      <section className="section-spacing">
      <div className="container-enterprise">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Success Stories Across Industries
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real-world results from our industry partnerships
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`${study.color} border rounded-xl p-6 hover:shadow-lg transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-4">
                {/* <div className="w-10 h-10 rounded-lg bg-white/50 flex items-center justify-center">
                  {industries.find(i => i.name === study.industry)?.icon}
                </div> */}
                <div className="w-10 h-10 rounded-lg bg-white/50 flex items-center justify-center">
                {study.icon}
              </div>

                <span className="font-semibold text-gray-900">{study.industry}</span>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{study.title}</h4>
              <div className="text-[#013b4f] font-semibold">{study.result}</div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-[#013b4f] font-medium rounded-lg border-2 border-[#013b4f] hover:bg-blue-50 transition-all duration-300"
          >
            View All Case Studies
          </motion.button>
        </div>
      </div>
      </section>

      {/* Industry Challenges Section */}
      <section className="section-spacing">
      <div className="container-enterprise">
        <div className="bg-gradient-to-br from-[#013b4f] to-[#013b4f] rounded-2xl sm:rounded-3xl p-8 sm:p-12 overflow-hidden relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2)_0px,transparent_50px)] bg-[length:100px_100px]" />
          </div>
          
          <div className="relative z-10 text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Solve Your Industry Challenges?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Our industry experts understand your unique business needs and can deliver solutions that drive real impact
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-[#013b4f] font-bold rounded-lg hover:shadow-xl transition-all duration-300"
              >
                Schedule Industry Consultation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                Download Industry Insights
              </motion.button>
            </div>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { label: "Industry Analysis", icon: <BarChart3 className="w-6 h-6" /> },
                { label: "Compliance Ready", icon: <Shield className="w-6 h-6" /> },
                { label: "Scalable Solutions", icon: <Zap className="w-6 h-6" /> },
                { label: "Global Support", icon: <Globe className="w-6 h-6" /> }
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="mb-2 text-white/80">{item.icon}</div>
                  <div className="text-sm font-medium">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </section>

      <Footer />
    </div>
  );
};

export default Industries;