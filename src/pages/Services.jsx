import { Link } from "react-router-dom";
import { ArrowRight, Bot, CloudCog, Code2, Globe2, LayoutTemplate, Megaphone, MonitorSmartphone, ShieldCheck, ShoppingBag } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const services = [
  { title: "Custom Software", text: "Business software that simplifies operations, connects teams and supports sustainable growth.", icon: Code2, points: ["ERP & CRM systems", "SaaS platforms"] },
  { title: "Web Development", text: "Fast, secure websites and web applications designed around your customers and business goals.", icon: Globe2, points: ["Corporate websites", "Web applications"] },
  { title: "Mobile App Development", text: "Reliable Android, iOS and cross-platform applications that work beautifully in the real world.", icon: MonitorSmartphone, points: ["Flutter & React Native", "Native integrations"] },
  { title: "UI/UX Design", text: "Thoughtful research and interface design that make every customer journey clear and engaging.", icon: LayoutTemplate, points: ["Product design", "Design systems"] },
  { title: "E-commerce Solutions", text: "Conversion-focused stores and B2B commerce platforms with secure, streamlined purchasing.", icon: ShoppingBag, points: ["Online stores", "Payments & integrations"] },
  { title: "Cloud & DevOps", text: "A dependable cloud foundation, automated delivery and visibility for your growing product.", icon: CloudCog, points: ["Cloud deployment", "CI/CD automation"] },
  { title: "AI & Automation", text: "Practical AI tools and workflow automation that reduce repetitive work and unlock better decisions.", icon: Bot, points: ["Business automation", "AI integrations"] },
  { title: "Digital Growth", text: "Search, analytics and campaign support to help the right customers discover your business.", icon: Megaphone, points: ["SEO strategy", "Performance analytics"] },
  { title: "Support & Maintenance", text: "Ongoing monitoring, improvements and technical support to keep your systems at their best.", icon: ShieldCheck, points: ["Security updates", "Performance support"] },
];

const Services = () => (
  <main className="overflow-x-clip bg-white">
    <section className="relative overflow-hidden bg-[#073f57] py-16 text-white sm:py-20 lg:py-24">
      <div className="absolute -right-28 -top-36 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div className="container-enterprise relative grid items-center gap-8 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Our services</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">Technology that moves your business forward.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">Aditya Infoway builds dependable digital products—from the first customer interaction to the systems powering your operations.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary !bg-white !text-[#0A4D68] hover:!bg-slate-100">Talk to our team <ArrowRight size={17} /></Link>
            <Link to="/products" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-[#0A4D68]">Explore products</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:max-w-md lg:justify-self-end">
          {["Strategy-led", "Built to scale", "Secure by design", "Long-term support"].map((item, i) => <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur"><span className="text-xs font-bold text-cyan-200">0{i + 1}</span><p className="mt-5 font-semibold">{item}</p></div>)}
        </div>
      </div>
    </section>

    <section className="section-spacing bg-slate-50">
      <div className="container-enterprise">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#088395]">What we do</p>
          <h2 className="mt-2 section-heading">Solutions for every stage of growth</h2>
          <p className="mt-3 section-subheading">Choose a focused service or bring us a complex challenge. Our teams connect strategy, design and engineering into one practical solution.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return <ScrollReveal key={service.title} variant="fadeUp" delay={index * 0.03}><article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#088395] hover:shadow-xl"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e6f5f8] text-[#0A4D68] transition group-hover:bg-[#0A4D68] group-hover:text-white"><Icon size={23} /></div><h3 className="mt-5 text-xl font-bold text-slate-900">{service.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{service.text}</p><ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm font-medium text-slate-700">{service.points.map(point => <li key={point} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#00b8d9]" />{point}</li>)}</ul></article></ScrollReveal>;
          })}
        </div>
      </div>
    </section>

    <section className="section-spacing bg-white"><div className="container-enterprise grid gap-8 rounded-3xl bg-[#eaf7f9] p-7 sm:p-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#088395]">Our commitment</p><h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">A partner your team can rely on.</h2></div><p className="text-base leading-7 text-slate-600">We communicate clearly, build with care and stay accountable after launch. That means a stronger product today and a better foundation for what comes next.</p></div></section>

    <section className="px-4 pb-12 sm:pb-16"><div className="container-enterprise rounded-3xl bg-[#0A4D68] px-6 py-12 text-center text-white sm:px-10"><h2 className="text-3xl font-extrabold sm:text-4xl">Let’s build something valuable together.</h2><p className="mx-auto mt-3 max-w-xl text-slate-200">Tell us what you need and our team will help you choose the right way forward.</p><Link to="/contact" className="btn-primary mt-7 !bg-white !text-[#0A4D68] hover:!bg-cyan-50">Start a conversation <ArrowRight size={17} /></Link></div></section>
  </main>
);

export default Services;
