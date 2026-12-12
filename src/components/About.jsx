import about from "../assets/long.png";
import meet from "../assets/small 1.png";
import ai from "../assets/small 2.png";
import ScrollReveal from "./ScrollReveal";

const About = () => {
  return (
    <section className="section-spacing bg-[#F8FAFC]">
      <div className="container-enterprise grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
        <ScrollReveal variant="fadeLeft">
          <div className="bg-white p-[35px] rounded-[24px] shadow-[0_15px_40px_rgba(0,0,0,0.05)] border border-[#E2E8F0]">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-10 bg-[#0A4D68] rounded-full" />
                <span className="text-sm font-semibold tracking-wider text-[#64748B] uppercase">
                  Since 2019
                </span>
              </div>

              <h2 className="section-heading mb-6 leading-tight relative">
                About Aditya Infoway
                <div className="absolute -bottom-3 left-0 w-24 h-1 bg-gradient-to-r from-[#0A4D68] to-[#00B8D9] rounded-full" />
              </h2>
            </div>

            <div className="relative mb-8 p-6 bg-gradient-to-r from-[#F8FAFC] to-white rounded-xl border border-[#E2E8F0]">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#0A4D68] rounded-l-xl" />
              <p className="text-[#0F172A] text-xl font-semibold leading-snug pl-4">
                Smart Software Solutions for Growing Businesses
              </p>
            </div>

            <div className="mb-10 relative">
              <div className="absolute -left-4 top-0 w-8 h-8 border-4 border-[#0A4D68]/10 rounded-full" />
              <p className="text-[#64748B] text-lg leading-relaxed font-medium pl-6">
                <span className="relative">
                  <span className="absolute -left-6 top-3 w-4 h-0.5 bg-[#0A4D68]" />
                  Aditya Infoway
                </span>{" "}
                is a trusted software development company delivering customized
                CRM, ERP, and web-based business solutions. Since 2019, we help
                businesses streamline operations, improve efficiency, and grow
                with scalable, secure, and cost-effective technology.
              </p>
            </div>

            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0A4D68] to-[#00B8D9] flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <p className="font-bold text-[#0A4D68] text-lg">
                  Industries We Serve
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Automobile",
                  "Real Estate",
                  "Co-operative Credit Society",
                  "B2B & B2C Businesses",
                ].map((industry, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-4 bg-[#F8FAFC] rounded-xl group hover:bg-white hover:shadow-md border border-transparent hover:border-[#E2E8F0] transition-all duration-400"
                  >
                    <div className="w-2 h-2 mt-2 bg-[#00B8D9] rounded-full group-hover:scale-125 transition-transform" />
                    <span className="text-[#0F172A] text-base font-semibold">
                      {industry}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative p-6 border border-[#0A4D68]/10 rounded-xl bg-gradient-to-r from-white to-[#F8FAFC]">
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-[#0A4D68] to-[#00B8D9] rounded-full flex items-center justify-center shadow-lg">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <p className="text-lg font-semibold text-[#0A4D68]">
                Build. Scale. Succeed with Aditya Infoway.
              </p>
              <div className="mt-3 flex gap-2">
                {[1, 2, 3].map((dot) => (
                  <div
                    key={dot}
                    className="w-2 h-2 bg-[#0A4D68]/30 rounded-full"
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeRight" delay={0.1}>
          <div className="grid grid-cols-2 gap-4 md:gap-5">
            <div className="row-span-2 group relative rounded-[20px] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.08)]">
              <img
                src={about}
                alt="Web Development"
                className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A4D68]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </div>

            <div className="group relative rounded-[20px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
              <img
                src={meet}
                alt="Mobile Apps"
                className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#088395]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </div>

            <div className="group relative rounded-[20px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
              <img
                src={ai}
                alt="AI Solutions"
                className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00B8D9]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
