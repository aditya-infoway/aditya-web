import { Search, Lightbulb, Palette, Code2, Rocket } from "lucide-react";

const steps = [
  { number: "01", title: "Discovery", text: "We learn about your goals, users and business process.", icon: Search },
  { number: "02", title: "Strategy", text: "We define the right solution, scope and delivery roadmap.", icon: Lightbulb },
  { number: "03", title: "Design", text: "We create clear, accessible experiences for every device.", icon: Palette },
  { number: "04", title: "Development", text: "Our team builds secure, scalable software in focused sprints.", icon: Code2 },
  { number: "05", title: "Launch & support", text: "We deploy confidently and stay with you as you grow.", icon: Rocket },
];

const Process = () => (
  <section className="section-spacing bg-white overflow-hidden">
    <div className="container-enterprise max-w-6xl">
      <div className="mx-auto max-w-2xl text-center section-header">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0A4D68]">How we work</p>
        <h2 className="mt-2 section-heading">A clear path from idea to impact</h2>
        <p className="mt-4 section-subheading">A transparent, collaborative process keeps your project moving and gives your team confidence at every stage.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <article key={step.number} className="group relative rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#0A4D68] hover:bg-white hover:shadow-lg">
              <span className="absolute right-5 top-4 text-4xl font-extrabold text-slate-200 transition group-hover:text-[#0A4D68]/15">{step.number}</span>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A4D68] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                <Icon size={23} aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Process;
