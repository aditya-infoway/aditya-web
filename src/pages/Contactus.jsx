import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaRegClock, FaPaperPlane, FaCheckCircle } from "react-icons/fa";
import Footer from "../components/Footer";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await fetch("http://localhost:5000/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setIsSubmitted(true);
          setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              service: "",
              message: "",
            });
          }, 3000);
        } else {
          alert("Failed to submit contact form");
        }
      } catch (error) {
        console.error(error);
        alert("Server error. Try again later.");
      }
    } else {
      setErrors(newErrors);
    }
  };

  const services = [
    "Saas Development",
    "Mobile App Development",
    "Web Development",
    "Branding",
    "ERP Product",
    "Automoblie Industries",
    "Co-Oprative Credit Society Solution",
    "Real Estate Broker Solution"
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden antialiased selection:bg-[#0A4D68] selection:text-white">
      <section className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0A4D68]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 left-10 w-[400px] h-[400px] bg-[#0A4D68]/5 rounded-full blur-3xl" />
        </div>

        <div className="container-enterprise relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-[#0A4D68]/5 border border-[#0A4D68]/15 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-[#0A4D68] animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0A4D68]">Connect With Us</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
            Let's Build Something <span className="text-transparent bg-clip-text bg-[#0A4D68]">Exceptional</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-500 font-medium leading-relaxed">
            Have a project in mind, system workflows to automate, or need dedicated tech expertise? Partner with Aditya Infoway to accelerate your digital transition.
          </p>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-enterprise grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0A4D68] bg-[#0A4D68]/5 border border-[#0A4D68]/15 px-3 py-1.5 rounded-full">Contact Channels</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">Direct Communication</h2>
              <p className="mt-3 text-slate-500 font-medium text-sm leading-relaxed">
                Reach out to Aditya Infoway directly to initiate evaluations, discuss dynamic software strategies, or track current support metrics.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 group hover:border-[#0A4D68]/40 hover:shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#0A4D68]/5 text-[#0A4D68] flex items-center justify-center text-lg group-hover:bg-[#0A4D68] group-hover:text-white transition-all duration-300 shrink-0">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Call / WhatsApp</h4>
                  <p className="text-slate-800 font-bold text-sm mt-0.5 hover:text-[#0A4D68] transition-colors">+91 90815 40775</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 group hover:border-[#0A4D68]/40 hover:shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#0A4D68]/5 text-[#0A4D68] flex items-center justify-center text-lg group-hover:bg-[#0A4D68] group-hover:text-white transition-all duration-300 shrink-0">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Official Email</h4>
                  <p className="text-slate-800 font-bold text-sm mt-0.5 hover:text-[#0A4D68] transition-colors break-all">adityainfoway1@gmail.com</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 group hover:border-[#0A4D68]/40 hover:shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#0A4D68]/5 text-[#0A4D68] flex items-center justify-center text-lg group-hover:bg-[#0A4D68] group-hover:text-white transition-all duration-300 shrink-0">
                  <FaRegClock />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Support Matrix</h4>
                  <p className="text-slate-800 font-bold text-sm mt-0.5">9:00 AM to 7:00 PM</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 text-slate-300 relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
              <h4 className="text-white font-bold text-base tracking-tight relative z-10">Why Connect With Us?</h4>
              <p className="mt-2 text-xs text-slate-400 font-medium leading-relaxed relative z-10">
                We remove unnecessary operational barriers to maintain an optimized pipeline. Every layout configuration and interface parameter is reviewed meticulously by our production desk.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] uppercase tracking-wider font-bold text-slate-500 relative z-10">
                <span>Response Window</span>
                <span className="text-white">24-48 Hours</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/40 relative overflow-hidden">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-20 text-center animate-fadeUp">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-3xl mb-4 border border-emerald-100 shadow-sm">
                  <FaCheckCircle />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Inquiry Received</h3>
                <p className="text-slate-500 text-sm font-medium mt-1 max-w-sm">
                  Thank you for reaching out to Aditya Infoway. Our team will examine your requirements shortly.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-8 border-b border-slate-100 pb-6">
                  <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">Quick Inquiry Form</h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Fill out this simple form and we will look into your request.</p>
                </div>

                <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full text-sm p-3.5 rounded-xl border ${errors.name ? "border-red-500 bg-red-50/10" : "border-slate-200 bg-slate-50/50"} focus:outline-none focus:border-[#0A4D68] focus:bg-white transition-all font-medium text-slate-800`}
                      placeholder="Enter your name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full text-sm p-3.5 rounded-xl border ${errors.email ? "border-red-500 bg-red-50/10" : "border-slate-200 bg-slate-50/50"} focus:outline-none focus:border-[#0A4D68] focus:bg-white transition-all font-medium text-slate-800`}
                        placeholder="Enter your email"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full text-sm p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:outline-none focus:border-[#0A4D68] focus:bg-white transition-all font-medium text-slate-800"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Select Required Service</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full text-sm p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:outline-none focus:border-[#0A4D68] focus:bg-white transition-all font-bold text-slate-700"
                    >
                      <option value="">Choose a option</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Message *</label>
                    <textarea
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full text-sm p-4 rounded-xl border ${errors.message ? "border-red-500 bg-red-50/10" : "border-slate-200 bg-slate-50/50"} focus:outline-none focus:border-[#0A4D68] focus:bg-white transition-all font-medium text-slate-800 resize-none`}
                      placeholder="Describe your requirement here..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.message}</p>}
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleSubmit}
                      className="w-full bg-[#0A4D68] hover:bg-[#0A4D68]/90 text-white font-extrabold text-sm py-4 rounded-xl flex items-center justify-center gap-2.5 uppercase tracking-wider shadow-lg shadow-[#0A4D68]/15 transition-all duration-300"
                    >
                      <FaPaperPlane className="text-xs" /> Send Inquiry
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;
