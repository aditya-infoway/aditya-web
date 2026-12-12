import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Calendar, Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/aditya-logo.jpg";

const menu = [
  { name: "Home", path: "/" },
  { name: "About us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Products", path: "/products" },
    { name: "Career", path: "/career" },
  { name: "Contact us", path: "/contact" },
];

const SelectMenu = ({ label, value, placeholder, options, isOpen, onToggle, onSelect }) => (
  <div className="relative">
    <label className="block text-sm font-medium text-[#0F172A] mb-1.5">{label}</label>
    <button type="button" onClick={onToggle} className="flex w-full items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-left text-sm transition hover:border-[#0A4D68] focus:outline-none focus:ring-2 focus:ring-[#0A4D68]">
      <span className={value ? "text-[#0F172A]" : "text-[#64748B]"}>{value || placeholder}</span><ChevronDown size={18} className={`text-[#0A4D68] transition-transform ${isOpen ? "rotate-180" : ""}`} />
    </button>
    <AnimatePresence>{isOpen && <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="absolute z-[60] mt-2 max-h-56 w-full overflow-auto rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-xl">
      {options.map((option) => <button key={option} type="button" onClick={() => onSelect(option)} className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-[#0F172A] hover:bg-[#0A4D68]/5"><span>{option}</span>{value === option && <Check size={16} className="text-[#0A4D68]" />}</button>)}
    </motion.div>}</AnimatePresence>
  </div>
);

const Nav = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [scrolled, setScrolled] = useState(false);
  const [activeSelect, setActiveSelect] = useState(null);

  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [businessType, setBusinessType] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const getCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    return days;
  };

  const getTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 18; hour++) {
      for (let minute of [0, 30]) {
        if (hour === 18 && minute === 30) break;
        const time = new Date();
        time.setHours(hour, minute, 0, 0);
        slots.push(time);
      }
    }
    return slots;
  };

  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "";
    return time.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSameDay = (date1, date2) => {
    if (!date1 || !date2) return false;
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < today;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!businessName || !email || !selectedDate || !selectedTime) {
      alert("Please fill all required fields and select date & time.");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          email,
          companySize,
          businessType,
          date: selectedDate ? selectedDate.toISOString().split("T")[0] : "",
          time: selectedTime ? selectedTime.toTimeString().split(" ")[0] : "",
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Demo scheduled successfully!");
        setShowModal(false);
        setBusinessName("");
        setEmail("");
        setCompanySize("");
        setBusinessType("");
        setSelectedDate(null);
        setSelectedTime(null);
      } else {
        alert("Failed to schedule demo: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Try again later.");
    }
    console.log("Form Submitted:", {
      businessName,
      email,
      companySize,
      businessType,
      selectedDate,
      selectedTime,
    });
    alert("Form submitted successfully!");
    setShowModal(false);
  };

  const calendarDays = getCalendarDays();
  const timeSlots = getTimeSlots();

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
            : "shadow-none"
        }`}
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(15px)",
          WebkitBackdropFilter: "blur(15px)",
          borderBottom: "1px solid rgba(226,232,240,0.8)",
        }}
      >
        <nav className="container-enterprise py-3 flex justify-between items-center">
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="w-32 md:w-36 h-auto cursor-pointer"
              loading="eager"
            />
          </Link>

          <ul className="hidden md:flex gap-1 font-medium items-center">
            {menu.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={index}>
                  <Link
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`nav-link-underline block px-4 py-2 text-[15px] font-medium ${
                      isActive
                        ? "active text-[#0A4D68] font-semibold"
                        : "text-[#64748B] hover:text-[#0A4D68]"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
            <li className="ml-2">
              <button
                onClick={() => setShowModal(true)}
                className="btn-primary text-sm !py-2.5 !px-5"
              >
                Book a Demo
              </button>
            </li>
          </ul>

          <motion.button
            className="md:hidden p-2 rounded-xl text-[#0A4D68] hover:bg-[#F8FAFC] transition-colors"
            onClick={() => setOpen(!open)}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </motion.button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-[#E2E8F0]"
              style={{
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(15px)",
              }}
            >
              <ul className="flex flex-col px-6 py-4 space-y-1">
                {menu.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setOpen(false)}
                      className={`block w-full text-left py-3 px-4 rounded-xl transition-all duration-300 ${
                        location.pathname === item.path
                          ? "bg-[#0A4D68]/5 text-[#0A4D68] font-semibold"
                          : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0A4D68]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: menu.length * 0.05 }}
                  className="pt-2"
                >
                  <button
                    onClick={() => {
                      setShowModal(true);
                      setOpen(false);
                    }}
                    className="btn-primary w-full text-sm"
                  >
                    Book a Demo
                  </button>
                </motion.li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div className="h-[72px]" />

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-visible"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between bg-[#0A4D68] px-6 py-4 text-white rounded-t-2xl">
                <h2 className="text-2xl font-bold">Demo Schedule</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all duration-300"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-8 overflow-visible">
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Business Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter business name"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className="w-full border border-[#E2E8F0] rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#0A4D68] outline-none transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="Enter email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-[#E2E8F0] rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-[#0A4D68] outline-none transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <SelectMenu label="Company Size" value={companySize} placeholder="Select company size" options={["0–5 employees", "6–10 employees", "11–20 employees", "21–50 employees", "50+ employees"]} isOpen={activeSelect === "size"} onToggle={() => setActiveSelect(activeSelect === "size" ? null : "size")} onSelect={(value) => { setCompanySize(value); setActiveSelect(null); }} />
                    <SelectMenu label="Business Type" value={businessType} placeholder="Select business type" options={["Automobile", "Real Estate", "Finance", "Education", "Healthcare", "Clinic", "FMCG", "Food", "Garment", "Other"]} isOpen={activeSelect === "business"} onToggle={() => setActiveSelect(activeSelect === "business" ? null : "business")} onSelect={(value) => { setBusinessType(value); setActiveSelect(null); }} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                      <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Select Date
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowDatePicker(!showDatePicker)}
                        className="w-full border border-[#E2E8F0] rounded-xl px-4 py-2.5 flex items-center gap-2 hover:border-[#0A4D68] transition focus:ring-2 focus:ring-[#0A4D68] outline-none text-left bg-white"
                      >
                        <Calendar size={18} className="text-[#64748B]" />
                        <span
                          className={
                            selectedDate ? "text-[#0F172A]" : "text-[#64748B]"
                          }
                        >
                          {selectedDate ? formatDate(selectedDate) : "Choose date"}
                        </span>
                      </button>

                      <AnimatePresence>
                        {showDatePicker && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="fixed z-50 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[95%] sm:w-80 max-h-[90vh] bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl p-4 overflow-auto"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setCurrentMonth(
                                    new Date(
                                      currentMonth.getFullYear(),
                                      currentMonth.getMonth() - 1
                                    )
                                  )
                                }
                                className="p-2 hover:bg-[#F8FAFC] rounded-lg transition"
                              >
                                ←
                              </button>
                              <div className="font-semibold text-[#0F172A] text-sm sm:text-base">
                                {currentMonth.toLocaleDateString("en-US", {
                                  month: "long",
                                  year: "numeric",
                                })}
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setCurrentMonth(
                                    new Date(
                                      currentMonth.getFullYear(),
                                      currentMonth.getMonth() + 1
                                    )
                                  )
                                }
                                className="p-2 hover:bg-[#F8FAFC] rounded-lg transition"
                              >
                                →
                              </button>
                            </div>

                            <div className="grid grid-cols-7 gap-1 mb-2 text-xs text-center font-medium text-[#64748B]">
                              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
                                (day) => (
                                  <div key={day}>{day}</div>
                                )
                              )}
                            </div>

                            <div className="grid grid-cols-7 gap-1">
                              {calendarDays.map((date, idx) => {
                                if (!date)
                                  return (
                                    <div key={idx} className="aspect-square" />
                                  );
                                const isSelected = isSameDay(date, selectedDate);
                                const isCurrentDay = isToday(date);
                                const isPast = isPastDate(date);
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    disabled={isPast}
                                    onClick={() => {
                                      const normalized = new Date(
                                        date.getFullYear(),
                                        date.getMonth(),
                                        date.getDate()
                                      );
                                      setSelectedDate(normalized);
                                      setShowDatePicker(false);
                                    }}
                                    className={`aspect-square flex items-center justify-center rounded-lg text-sm transition ${
                                      isPast
                                        ? "text-[#CBD5E1] cursor-not-allowed"
                                        : "hover:bg-[#0A4D68]/5"
                                    } ${
                                      isSelected
                                        ? "bg-[#0A4D68] text-white font-semibold"
                                        : ""
                                    } ${
                                      isCurrentDay && !isSelected
                                        ? "bg-[#00B8D9]/10 font-semibold text-[#0A4D68]"
                                        : ""
                                    }`}
                                  >
                                    {date.getDate()}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <SelectMenu label="Select Time" value={selectedTime ? formatTime(selectedTime) : ""} placeholder="Choose time" options={timeSlots.map(formatTime)} isOpen={activeSelect === "time"} onToggle={() => setActiveSelect(activeSelect === "time" ? null : "time")} onSelect={(value) => { setSelectedTime(timeSlots.find((time) => formatTime(time) === value)); setActiveSelect(null); }} />
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    onClick={handleSubmit}
                    type="submit"
                    className="btn-primary text-sm"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
