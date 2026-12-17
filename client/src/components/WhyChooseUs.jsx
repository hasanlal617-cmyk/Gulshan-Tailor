import React, { useEffect, useRef } from 'react';
import {
  Award,
  CheckCheck,
  Eye,
  MapPin,
  Palette,
  UserCheck,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    title: 'Quality Stitching',
    description:
      'Strong seam density, neat overlocking, and durable threadwork built to hold shape through regular wear and washing.',
    icon: Award,
  },
  {
    title: 'Personalized Fitting',
    description:
      'Every pattern is cut around your exact posture, shoulder slope, and comfort preference—never generic ready-made sizing.',
    icon: UserCheck,
  },
  {
    title: 'Attention to Detail',
    description:
      'Crisp collars, aligned buttonholes, clean pocket corners, and precision topstitching on every shirt, suit, and kurta.',
    icon: Eye,
  },
  {
    title: 'Custom Designs',
    description:
      'Choose your preferred collar styles, cuff shapes, pleats, placket patterns, and traditional silhouettes tailored your way.',
    icon: Palette,
  },
  {
    title: 'Professional Finishing',
    description:
      'Steam-pressed finish, balanced drape, and final quality inspection before handover so your garment is ready to wear.',
    icon: CheckCheck,
  },
  {
    title: 'Convenient Location',
    description:
      'Located right opposite Jogeshwari Railway Station (W) at Habib Park Shop No. 1—easy drop-off and pickup six days a week.',
    icon: MapPin,
  },
];

export const WhyChooseUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.why-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="bg-[#F8F7F2] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087A45] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#E87932]" />
            The Gulshan Standard
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-[#174B35] sm:text-4xl">
            Why Customers Trust Gulshan Tailor
          </h2>
          <div className="mx-auto mt-3 flex justify-center gap-1.5">
            <span className="h-1 w-16 rounded-full bg-[#E87932]" />
            <span className="h-1 w-6 rounded-full bg-[#087A45]" />
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="why-card group relative rounded-2xl border border-[#F1F1ED] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#087A45]/40 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#087A45]/10 text-[#087A45] transition-colors duration-300 group-hover:bg-[#087A45] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#E87932] text-[10px] font-bold text-white">
                      {idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#174B35]">{reason.title}</h3>
                    <div className="mt-1 h-0.5 w-8 rounded-full bg-[#E87932]/70 transition-all duration-300 group-hover:w-14" />
                    <p className="mt-2.5 text-sm leading-relaxed text-[#252525]/75">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
