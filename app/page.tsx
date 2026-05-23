"use client";

import { useEffect } from "react";
import Link from "next/link";
import Nav from "./components/nav";
import BackgroundVideo from "./components/BackgroundVideo";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.05 }
    );

    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden", color: "white" }}>
      <BackgroundVideo />
      <Nav name="about" />

      {/* Hero Section */}
      <section className="relative flex flex-col justify-center items-center text-center px-4 pt-32 pb-16 min-h-[90vh]">
        <div className="absolute inset-0 bg-black/40 -z-10 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-8 shadow-[0_0_15px_rgba(245,158,11,0.15)] font-['Chakra_Petch']">
            <i className="fa-solid fa-satellite"></i> India's First & Largest Space Tech Fest
          </div>

          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight uppercase leading-tight font-['Chakra_Petch'] mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            National Students' <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500">
              Space Challenge
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-300 font-medium max-w-2xl mx-auto leading-relaxed mb-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
            Organized by <span className="text-amber-400 font-bold">spAts</span>, the official Space Technology Students' Society of <span className="text-white font-bold">IIT Kharagpur</span>, in association with <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-amber-400 font-bold">ISRO</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center w-full max-w-md">
            <Link 
              href="/events" 
              className="px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 border-2 border-pink-500 text-white bg-pink-500/10 hover:bg-pink-500 hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transform hover:-translate-y-1 text-center font-['Chakra_Petch']"
            >
              EXPLORE EVENTS
            </Link>
            <Link 
              href="/schedule" 
              className="px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 border-2 border-amber-500 text-white bg-amber-500/10 hover:bg-amber-500 hover:text-black hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transform hover:-translate-y-1 text-center font-['Chakra_Petch']"
            >
              VIEW SCHEDULE
            </Link>
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 px-4 scroll-reveal">
          <div className="backdrop-blur-md bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 text-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <div className="text-4xl font-extrabold text-pink-500 mb-2 font-['Chakra_Petch']">10+</div>
            <div className="text-xs uppercase tracking-widest text-zinc-400 font-bold">Space Tech Competitions</div>
          </div>
          <div className="backdrop-blur-md bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 text-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <div className="text-4xl font-extrabold text-amber-400 mb-2 font-['Chakra_Petch']">5000+</div>
            <div className="text-xs uppercase tracking-widest text-zinc-400 font-bold">National Participants</div>
          </div>
          <div className="backdrop-blur-md bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 text-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <div className="text-4xl font-extrabold text-purple-500 mb-2 font-['Chakra_Petch']">₹2,00,000+</div>
            <div className="text-xs uppercase tracking-widest text-zinc-400 font-bold">Total Prize Pools</div>
          </div>
        </div>
      </section>

      {/* About NSSC Section */}
      <section className="relative px-6 py-20 max-w-5xl mx-auto scroll-reveal">
        <div className="backdrop-blur-xl bg-zinc-950/80 border border-pink-500/20 rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
            
            <div className="md:col-span-3">
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase font-['Chakra_Petch'] mb-6 tracking-wide border-b border-pink-500/20 pb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-amber-500">
                About NSSC
              </h2>
              <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6 font-['Inter']">
                The <strong>National Students' Space Challenge (NSSC)</strong> is India's first and largest space-technology fest. Organised annually by <strong>spAts</strong>, the official student society of <strong>IIT Kharagpur</strong>, the challenge offers a highly prestigious national platform for space technology enthusiasts, engineers, and observants across the country.
              </p>
              <p className="text-zinc-300 text-sm md:text-base leading-relaxed font-['Inter']">
                In close collaboration with <strong>ISRO</strong>, NSSC aims to build robust platforms for space tech education, hands-on aerospace robotics engineering, water rocketry, deep space computational analyses, and paper designs solving realistic cosmic dilemmas.
              </p>
            </div>

            <div className="md:col-span-2 flex justify-center items-center">
              <div className="relative group w-64 h-64 flex justify-center items-center">
                <div className="absolute inset-0 border border-pink-500/40 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-2 border border-dashed border-amber-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-4 border border-purple-500/20 rounded-full animate-[spin_25s_linear_infinite]" />
                <div className="w-48 h-48 rounded-full bg-zinc-900 border-2 border-amber-500/80 flex flex-col justify-center items-center text-center p-4 shadow-[0_0_40px_rgba(245,158,11,0.25)]">
                  <img src="/Assets/website.webp" alt="NSSC" className="w-24 h-auto object-contain mb-2" />
                  <div className="text-xs font-bold font-['Chakra_Petch'] text-amber-400 tracking-widest">NSSC 2026</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-extrabold uppercase text-center font-['Chakra_Petch'] mb-12 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-amber-500">
          Campaign Highlights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="backdrop-blur-md bg-zinc-950/70 border border-zinc-800 rounded-3xl p-8 hover:border-pink-500/40 transition-all duration-300 group shadow-[0_15px_30px_rgba(0,0,0,0.5)] scroll-reveal">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex justify-center items-center text-pink-500 text-xl mb-6 group-hover:bg-pink-500 group-hover:text-black transition-all duration-300">
              <i className="fa-solid fa-gears"></i>
            </div>
            <h3 className="text-xl font-bold font-['Chakra_Petch'] text-white mb-4 uppercase tracking-wide">
              Engineering Feats
            </h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-['Inter']">
              Flagship technical events like **Lift Off** (Water Rocketry) and **ARES** (Mars Rover Simulation) challenging participants to build physical hardware matching strict aerospace tolerances.
            </p>
          </div>

          {/* Card 2 */}
          <div className="backdrop-blur-md bg-zinc-950/70 border border-zinc-800 rounded-3xl p-8 hover:border-amber-500/40 transition-all duration-300 group shadow-[0_15px_30px_rgba(0,0,0,0.5)] scroll-reveal">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex justify-center items-center text-amber-400 text-xl mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <h3 className="text-xl font-bold font-['Chakra_Petch'] text-white mb-4 uppercase tracking-wide">
              Scholastic Events
            </h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-['Inter']">
              Intense competitions in aerospace policy case studies, research presentations, astrophysical calculations, and astrophysics quizzes testing scientific depth.
            </p>
          </div>

          {/* Card 3 */}
          <div className="backdrop-blur-md bg-zinc-950/70 border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/40 transition-all duration-300 group shadow-[0_15px_30px_rgba(0,0,0,0.5)] scroll-reveal">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex justify-center items-center text-purple-500 text-xl mb-6 group-hover:bg-purple-500 group-hover:text-black transition-all duration-300">
              <i className="fa-solid fa-user-astronaut"></i>
            </div>
            <h3 className="text-xl font-bold font-['Chakra_Petch'] text-white mb-4 uppercase tracking-wide">
              Cosmic Interactions
            </h3>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-['Inter']">
              Talks by ISRO chairmen, Observational Space Camps at night, cosmic stargazing, astrophotography, and hands-on workshops in aerodynamic design.
            </p>
          </div>

        </div>
      </section>

      {/* Footer Spacer */}
      <div className="h-20" />
    </div>
  );
}
