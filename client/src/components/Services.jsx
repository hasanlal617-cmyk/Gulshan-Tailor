import React, { useEffect, useRef } from 'react';
import {
  Check,
  Crown,
  Layers,
  Ruler,
  Scissors,
  Shirt,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    number: '01',
    title: 'Kurta, Paijama & Salwar Suits',
    description:
      'Custom-tailored Kurta & Paijama Suits, Kurta & Salwar Suits, and Kurta & Pant combinations cut for crisp posture and all-day comfort.',
    tag: 'Signature Ethnic',
    icon: Crown,
  },
  {
    number: '02',
    title: 'Pathani, Aligadh & Chudidar',
    description:
      'Authentic stitching for Pathani Suits, Aligadh Suits, and Chudidar Suits with structured collars, neat cuffs, and balanced traditional drape.',
    tag: 'Traditional Cuts',
    icon: Scissors,
  },
  {
    number: '03',
    title: 'Kurta Embroidery & Custom Work',
    description:
      'Refined Kurta Embroidery, decorative neckline and placket detailing, and bespoke Show Button styling for Eid, weddings, and celebrations.',
    tag: 'Festive Detail',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'Suiting & Shirting Material',
    description:
      'Curated formal suiting and shirting fabrics available right in our shop—plus crisp stitching for office shirts, trousers, and formal suits.',
    tag: 'Fabrics & Formals',
    icon: Shirt,
  },
  {
    number: '05',
    title: 'Clothing Alterations & Fitting',
    description:
      'Precision garment alterations, resizing, tapering, invisible hemming, and personal one-on-one custom trial fittings.',
    tag: 'Exact Fit',
    icon: Ruler,
  },
  {
    number: '06',
    title: 'Lungies, Rumal, Topi & Attar',
    description:
      'Complete your outfit in one visit with quality Lungies, Rumal, Topi, Show Buttons, and traditional Attar fragrances stocked in-store.',
    tag: 'Store Essentials',
    icon: Layers,
  },
];

const SPECIALIST_ITEMS = [
  'Kurta & Paijama Suit',
  'Kurta & Salwar Suit',
  'Kurta Embroidery',
  'Kurta & Pant',
  'Pathani Suit',
  'Aligadh Suit',
  'Chudidar Suit',
];

const STORE_ACCESSORIES = [
  'Lungies',
  'Rumal',
  'Topi',
  'Show Button & Attar',
  'Suiting & Shirting Material',
];

export const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="bg-[#F8F7F2] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087A45] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#E87932]" />
            Services &amp; Specialties
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-[#174B35] sm:text-4xl">
            Specialist Tailoring, Fabrics &amp; Accessories
          </h2>
          <div className="mx-auto mt-3 flex justify-center gap-1.5">
            <span className="h-1 w-16 rounded-full bg-[#087A45]" />
            <span className="h-1 w-6 rounded-full bg-[#E87932]" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#252525]/80 sm:text-base">
            From bespoke Kurta, Pathani, Aligadh &amp; Chudidar stitching and embroidery
            to suiting/shirting fabrics, alterations, and traditional accessories.
          </p>
        </div>

        {/* 6 Service Cards */}
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="service-card group relative overflow-hidden rounded-2xl border border-[#F1F1ED] bg-white p-5 shadow-[0_8px_28px_rgba(23,75,53,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#087A45] hover:shadow-[0_18px_38px_rgba(8,122,69,0.12)] sm:p-7"
              >
                <div className="absolute right-0 top-0 h-1.5 w-16 rounded-bl-full bg-[#E87932] transition-all duration-300 group-hover:w-24" />

                <div className="flex items-center justify-between">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#087A45]/10 text-[#087A45] transition-colors duration-300 group-hover:bg-[#087A45] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-extrabold tracking-widest text-[#E87932]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#252525] transition-colors group-hover:text-[#087A45]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#252525]/75">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#F1F1ED] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E87932]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E87932]" />
                    {service.tag}
                  </span>
                  <a
                    href="#contact"
                    className="text-xs font-bold text-[#087A45] transition-colors group-hover:text-[#E87932]"
                  >
                    Enquire &rarr;
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete "Specialist For" Card Summary (Matches Visiting Card Back) */}
        <div className="mt-8 rounded-3xl border border-[#087A45]/20 bg-white p-5 shadow-sm sm:mt-10 sm:p-8">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E87932]" />
                <h3 className="text-lg font-extrabold text-[#174B35] sm:text-xl">
                  Official &ldquo;Specialist For&rdquo; Tailoring Menu
                </h3>
              </div>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {SPECIALIST_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl bg-[#F8F7F2] px-3.5 py-2.5 text-sm font-semibold text-[#174B35]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#E87932]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#F1F1ED] bg-[#174B35] p-6 text-white lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4A16B]">
                Also Available In-Store
              </p>
              <h4 className="mt-1.5 text-xl font-extrabold text-white">
                Fabrics &amp; Traditional Essentials
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {STORE_ACCESSORIES.map((acc) => (
                  <span
                    key={acc}
                    className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {acc}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E87932] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#087A45] sm:w-auto sm:py-2.5"
              >
                Ask Availability or Book Fitting &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
