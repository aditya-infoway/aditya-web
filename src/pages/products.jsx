import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeIndianRupee,
  Building2,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  PackageSearch,
  Store,
  Tractor,
  UsersRound,
} from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const featured = [
  {
    name: "AutoBook",
    category: "Automotive dealership management",
    icon: CalendarDays,
    text: "Bring vehicle inventory, enquiries, test drives, delivery and follow-ups into one organised workspace.",
    features: [
      "Vehicle inventory",
      "Lead & booking management",
      "RTO and insurance tracking",
    ],
  },
  {
    name: "BrokerBook",
    category: "Real estate operations",
    icon: Building2,
    text: "Manage properties, customer requirements, broker activity and commissions from a single platform.",
    features: [
      "Property listings",
      "Lead matching",
      "Broker commission workflows",
    ],
  },
  {
    name: "FinanceBook",
    category: "Finance & lending operations",
    icon: BadgeIndianRupee,
    text: "A secure platform for loan workflows, customer records, collections and business reporting.",
    features: ["Loan management", "Collection tracking", "Business reports"],
  },
];

const solutions = [
  {
    name: "Business management",
    icon: UsersRound,
    text: "CRM, ERP, HRMS and operations tools built around your workflow.",
  },
  {
    name: "E-commerce",
    icon: Store,
    text: "Customer-friendly stores, marketplaces and B2B ordering portals.",
  },
  {
    name: "Education",
    icon: GraduationCap,
    text: "Campus, student, learning and examination management platforms.",
  },
  {
    name: "Healthcare",
    icon: HeartPulse,
    text: "Clinic, appointment, pharmacy and patient-management systems.",
  },
  {
    name: "Agriculture",
    icon: Tractor,
    text: "Farm, machinery, marketplace and distribution solutions for AgriTech.",
  },
  {
    name: "Logistics",
    icon: PackageSearch,
    text: "Dispatch, fleet, inventory and fulfilment management tools.",
  },
];

const Products = () => (
  <main className="overflow-x-clip bg-white">
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#0A4D68]/10 blur-3xl" />
      <div className="container-enterprise relative grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0A4D68]">
            Our products
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Software built for the way you work.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Practical, scalable business products from Aditya Infoway—ready to
            support your industry today and flexible enough to grow tomorrow.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Request a product demo <ArrowRight size={17} />
          </Link>
        </div>
        <div className="rounded-3xl bg-[#0A4D68] p-6 text-white shadow-xl sm:p-8">
          <p className="text-sm font-semibold text-white/70">
            One connected platform
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {["Customers", "Operations", "Reports", "Growth"].map((item, i) => (
              <div
                key={item}
                className="rounded-xl border border-white/15 bg-white/10 p-4"
              >
                <span className="text-xs text-white/70">0{i + 1}</span>
                <p className="mt-4 font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="section-spacing">
      <div className="container-enterprise">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#088395]">
            Featured products
          </p>
          <h2 className="mt-2 section-heading">
            Ready-to-use systems, tailored to you
          </h2>
          <p className="mt-3 section-subheading">
            Start with a proven platform and adapt it to your processes, teams
            and brand.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((product, index) => {
            const Icon = product.icon;
            return (
              <ScrollReveal
                key={product.name}
                variant="fadeUp"
                delay={index * 0.06}
              >
                <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#088395] hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f5f8] text-[#0A4D68]">
                      <Icon size={26} />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      Platform
                    </span>
                  </div>
                  <p className="mt-6 text-sm font-semibold text-[#088395]">
                    {product.category}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {product.text}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-[#088395]"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0A4D68]"
                  >
                    Talk about {product.name} <ArrowRight size={17} />
                  </Link>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="section-spacing bg-slate-50">
      <div className="container-enterprise">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#088395]">
              Industry solutions
            </p>
            <h2 className="mt-2 section-heading">
              A foundation for your next big idea
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0A4D68]"
          >
            Need something custom? <ArrowRight size={17} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <ScrollReveal
                key={solution.name}
                variant="fadeUp"
                delay={index * 0.04}
              >
                <article className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#088395] hover:shadow-lg">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f5f8] text-[#0A4D68]">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {solution.name}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {solution.text}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="px-4 py-12 sm:py-16">
      <div className="container-enterprise rounded-3xl bg-[#0A4D68] px-6 py-12 text-center text-white sm:px-10">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          See the right product for your business.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-200">
          Book a quick conversation and we’ll help you find the product or
          custom solution that fits.
        </p>
        <Link
          to="/contact"
          className="btn-primary mt-7 !bg-white !text-[#0A4D68] hover:!bg-cyan-50"
        >
          Book a demo <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  </main>
);

export default Products;
