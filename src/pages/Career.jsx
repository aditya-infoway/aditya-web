import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronDown,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Send,
  UsersRound,
} from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const jobs = [
  {
    title: "Laravel Developer",
    type: "Full time · 2–4 years",
    details: [
      "Build secure, scalable PHP and Laravel applications.",
      "Work with REST APIs, databases and performance optimisation.",
      "Collaborate closely with design and frontend teams.",
    ],
  },
  {
    title: "React Developer",
    type: "Full time · 1–3 years",
    details: [
      "Create polished, responsive user interfaces with React.",
      "Work with modern JavaScript, APIs and component systems.",
      "Write maintainable, well-tested frontend code.",
    ],
  },
  {
    title: "Node.js Developer",
    type: "Full time · 2–5 years",
    details: [
      "Develop backend services and reliable APIs.",
      "Work with databases, authentication and integrations.",
      "Help improve application performance and reliability.",
    ],
  },
];

const Career = () => {
  const [openJob, setOpenJob] = useState(null);
  const [application, setApplication] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    portfolio: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (e) =>
    setApplication({ ...application, [e.target.name]: e.target.value });

  return (
    <main className="overflow-x-clip bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0A4D68] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="container-enterprise relative grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.18em] text-white/70">
              Careers at Aditya Infoway
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Do meaningful work with good people.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
              We are a growing team of curious people who design and build technology
              that helps businesses move forward.
            </p>
            <a
              href="#openings"
              className="group btn-primary mt-8 inline-flex items-center gap-2 !bg-white !text-[#0A4D68] transition-all duration-300 hover:!bg-slate-100 hover:shadow-lg hover:shadow-black/10 active:scale-[0.98]"
            >
              View open roles{" "}
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:max-w-md lg:justify-self-end">
            {[
              ["Collaborative", UsersRound],
              ["Learn & grow", GraduationCap],
              ["Make an impact", Lightbulb],
              ["People first", HeartHandshake],
            ].map(([label, Icon]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/15"
              >
                <Icon size={22} />
                <p className="mt-5 font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="section-spacing">
        <div className="container-enterprise grid gap-7 lg:grid-cols-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.18em] text-[#0A4D68]">
              Our culture
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              A place to do your best work.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
            {[
              ["Ownership", "Take initiative and see your work make a difference."],
              ["Craft", "Care about the small details as much as the final result."],
              ["Teamwork", "Share ideas, ask questions and help each other succeed."],
            ].map(([title, text]) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/50"
              >
                <h3 className="font-bold text-[#0A4D68]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Accordion */}
      <section className="section-spacing bg-slate-50">
        <div id="openings" className="container-enterprise max-w-4xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[.18em] text-[#0A4D68]">
              Open positions
            </p>
            <h2 className="mt-2 section-heading">Join our team</h2>
            <p className="mx-auto mt-3 max-w-xl section-subheading">
              Explore the current roles at Aditya Infoway. Don’t see your role? You
              can still send us your profile.
            </p>
          </div>
          <div className="space-y-3">
            {jobs.map((job, index) => (
              <ScrollReveal key={job.title} variant="fadeUp" delay={index * 0.05}>
                <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-md">
                  <button
                    onClick={() => setOpenJob(openJob === index ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-200 hover:bg-slate-50/80"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{job.type}</p>
                    </div>
                    <ChevronDown
                      size={21}
                      className={`shrink-0 text-[#0A4D68] transition-transform duration-300 ${
                        openJob === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openJob === index && (
                    <div className="border-t border-slate-100 p-5">
                      <ul className="space-y-2 text-sm leading-6 text-slate-600">
                        {job.details.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A4D68]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#apply"
                        className="group btn-primary mt-5 inline-flex items-center gap-2 !py-2.5 !px-5 transition-all duration-300 hover:shadow-md active:scale-[0.98]"
                      >
                        Apply for this role{" "}
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </a>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Perks / Benefits Section */}
      <section className="section-spacing">
        <div className="container-enterprise grid gap-6 sm:grid-cols-3">
          {[
            [
              BriefcaseBusiness,
              "Practical experience",
              "Work on real products and client challenges.",
            ],
            [
              GraduationCap,
              "Learning support",
              "Grow your skills through peer support and new responsibilities.",
            ],
            [
              HeartHandshake,
              "Respectful workplace",
              "A friendly team that values clear communication and balance.",
            ],
          ].map(([Icon, title, text]) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/50"
            >
              <Icon className="text-[#0A4D68]" size={25} />
              <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply" className="bg-slate-50 px-4 py-14">
        <div className="container-enterprise max-w-3xl rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A4D68] text-white">
              <Send size={22} />
            </div>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900">
              Apply to Aditya Infoway
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Share your details and portfolio. Our hiring team will contact shortlisted
              candidates.
            </p>
          </div>

          {sent ? (
            <div className="mt-8 rounded-2xl bg-[#0A4D68]/5 p-8 text-center">
              <h3 className="text-xl font-bold text-[#0A4D68]">
                Application received
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Thank you. We will review your profile and get in touch if there is a
                suitable opportunity.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 grid gap-5 sm:grid-cols-2"
            >
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Full name *
                </label>
                <input
                  required
                  name="name"
                  value={application.name}
                  onChange={update}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition-all duration-200 focus:border-[#0A4D68] focus:ring-2 focus:ring-[#0A4D68]/10 hover:border-slate-300"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Email address *
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={application.email}
                  onChange={update}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition-all duration-200 focus:border-[#0A4D68] focus:ring-2 focus:ring-[#0A4D68]/10 hover:border-slate-300"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Phone number
                </label>
                <input
                  name="phone"
                  value={application.phone}
                  onChange={update}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition-all duration-200 focus:border-[#0A4D68] focus:ring-2 focus:ring-[#0A4D68]/10 hover:border-slate-300"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Role *
                </label>
                <select
                  required
                  name="role"
                  value={application.role}
                  onChange={update}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all duration-200 focus:border-[#0A4D68] focus:ring-2 focus:ring-[#0A4D68]/10 hover:border-slate-300"
                >
                  <option value="">Select a role</option>
                  {jobs.map((job) => (
                    <option key={job.title}>{job.title}</option>
                  ))}
                  <option>General application</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Portfolio or LinkedIn URL *
                </label>
                <input
                  required
                  type="url"
                  name="portfolio"
                  value={application.portfolio}
                  onChange={update}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition-all duration-200 focus:border-[#0A4D68] focus:ring-2 focus:ring-[#0A4D68]/10 hover:border-slate-300"
                  placeholder="https://"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={application.message}
                  onChange={update}
                  rows="4"
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition-all duration-200 focus:border-[#0A4D68] focus:ring-2 focus:ring-[#0A4D68]/10 hover:border-slate-300"
                  placeholder="Tell us briefly about yourself"
                />
              </div>

              {/* Main Submit Button with hover effect */}
              <button
                type="submit"
                className="group btn-primary sm:col-span-2 !rounded-xl relative flex items-center justify-center gap-2 overflow-hidden duration-300 hover:brightness-110  hover:shadow-lg hover:shadow-[#0A4D68]/25 "
              >
                <span>Submit application</span>
                <ArrowRight
                  size={17}
                  className=" duration-300 group-hover:translate-x-1.5"
                />
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};

export default Career;