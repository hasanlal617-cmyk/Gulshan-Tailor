
import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  RefreshCw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';

const HERO_SPECIALTIES = [
  'Kurta & Paijama',
  'Pathani & Aligadh Suit',
  'Chudidar Suit',
  'Kurta Embroidery',
  'Suiting & Shirting Material',
];

// GitHub Pages compatible image paths
const IMAGE_BASE = `${import.meta.env.BASE_URL}images/`;

export const Hero = () => {
  const heroRef = useRef(null);
  const [cardSide, setCardSide] = useState('front');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      }).from(
        '.hero-visual',
        {
          scale: 0.96,
          x: 24,
          opacity: 0,
          duration: 0.85,
          clearProps: 'transform,opacity',
        },
        '-=0.5'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-[#F8F7F2] pb-12 pt-8 sm:pb-24 sm:pt-14 lg:pt-16"
    >
      {/* Subtle Decorative Green & Orange Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#087A45]/7 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-8 h-72 w-72 rounded-full bg-[#E87932]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-12 hidden h-[1px] w-24 border-t-2 border-dashed border-[#E87932]/40 xl:block"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">

        {/* Left Content */}
        <div className="min-w-0 lg:col-span-6">
          <div className="hero-stagger inline-flex max-w-full items-center gap-2 rounded-full border border-[#087A45]/20 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#174B35] shadow-sm sm:px-4 sm:text-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E87932]" />
            <span className="truncate">
              Jogeshwari West, Mumbai &bull; Bespoke &amp; Ethnic Tailoring
            </span>
          </div>

          <h1 className="hero-stagger mt-5 text-[2rem] font-extrabold leading-[1.14] tracking-tight text-[#252525] sm:mt-6 sm:text-5xl lg:text-[3.35rem]">
            <span className="text-[#087A45]">Perfect Fit.</span>{' '}
            <span className="text-[#E87932]">Perfect Style.</span>{' '}
            <span className="block text-[#174B35]">Tailored for You.</span>
          </h1>

          {/* Decorative accent bar */}
          <div className="hero-stagger mt-5 flex items-center gap-2">
            <span className="h-1.5 w-14 rounded-full bg-[#087A45]" />
            <span className="h-1.5 w-6 rounded-full bg-[#E87932]" />
            <span className="h-1.5 w-2.5 rounded-full bg-[#F4A16B]" />
          </div>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#252525]/85 sm:text-lg">
            Quality tailoring and clothing alterations in Jogeshwari West, Mumbai.
            Specialists in{' '}
            <strong className="text-[#174B35]">
              Kurta &amp; Paijama, Pathani, Aligadh &amp; Chudidar Suits, Kurta Embroidery
            </strong>
            , Suiting &amp; Shirting Material, plus traditional accessories.
          </p>

          {/* Specialty Tags */}
          <div className="hero-stagger mt-4 flex flex-wrap gap-2">
            {HERO_SPECIALTIES.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#087A45]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#174B35]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hero-stagger mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#contact"
              className="btn-brand-primary inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold shadow-md sm:w-auto sm:px-6 sm:text-base"
            >
              <Scissors className="h-4 w-4 shrink-0" />
              Book a Stitching Consultation
            </a>

            <a
              href="#gallery"
              className="btn-brand-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold sm:w-auto sm:px-6 sm:text-base"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4 shrink-0 text-[#E87932]" />
            </a>
          </div>

          {/* Authentic Shop Quick Info Strip */}
          <div className="hero-stagger mt-9 grid grid-cols-1 gap-3 rounded-2xl border border-[#087A45]/15 bg-white p-4 shadow-sm sm:grid-cols-3">

            <div className="flex items-start gap-2.5">
              <div className="rounded-lg bg-[#F8F7F2] p-2 text-[#E87932]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#174B35]">
                  Shop Timings
                </p>
                <p className="text-xs font-medium text-[#252525]">
                  11:00 a.m. – 8:00 p.m.
                </p>
                <p className="text-[11px] font-semibold text-[#E87932]">
                  Thursday Closed
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="rounded-lg bg-[#F8F7F2] p-2 text-[#087A45]">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#174B35]">
                  Call Masters
                </p>
                <a
                  href="tel:9820108474"
                  className="block text-xs font-semibold text-[#252525] hover:text-[#E87932]"
                >
                  9820108474
                </a>
                <a
                  href="tel:9820104696"
                  className="block text-xs font-semibold text-[#252525] hover:text-[#E87932]"
                >
                  9820104696
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="rounded-lg bg-[#F8F7F2] p-2 text-[#E87932]">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#174B35]">
                  Location
                </p>
                <p className="text-xs font-medium leading-snug text-[#252525]">
                  Habib Park Shop No.1, Opp. Jogeshwari Stn (W)
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side Tailoring Photo */}
        <div className="hero-visual relative min-w-0 lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:ml-auto lg:mr-0">

            <div
              aria-hidden="true"
              className="absolute -bottom-2.5 -right-2 h-full w-full rounded-3xl border-2 border-[#E87932]/50 bg-[#087A45]/10 sm:-bottom-4 sm:-right-4"
            />

            <div
              aria-hidden="true"
              className="absolute -left-2 -top-2 h-16 w-16 rounded-2xl border-l-4 border-t-4 border-[#087A45] sm:-left-3 sm:-top-3 sm:h-20 sm:w-20"
            />

            <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_24px_54px_-16px_rgba(23,75,53,0.28)]">
              <img
                src={`${IMAGE_BASE}shopfront.jpg`}
                alt="Gulshan Tailor Shopfront in Jogeshwari West, Mumbai"
                className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />

              <div className="flex items-center justify-between gap-2 bg-[#174B35] px-3.5 py-2.5 text-white sm:px-5 sm:py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F4A16B]" />
                  <span className="truncate text-[11px] font-semibold tracking-wide sm:text-xs">
                    Gulshan Tailor Showroom &bull; Jogeshwari (W)
                  </span>
                </div>

                <span className="shrink-0 rounded-full bg-[#E87932] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Open 6 Days
                </span>
              </div>
            </div>

            {/* Floating Official Visiting Card Preview */}
            <div className="mt-4 sm:absolute sm:-bottom-10 sm:-left-10 sm:mt-0 sm:w-80">
              <div className="overflow-hidden rounded-2xl border-2 border-[#E87932]/50 bg-white p-1.5 shadow-xl transition-transform duration-300 hover:-translate-y-1">

                <img
                  src={
                    cardSide === 'front'
                      ? `${IMAGE_BASE}visiting-card.jpg`
                      : `${IMAGE_BASE}visiting-card-back.jpg`
                  }
                  alt={
                    cardSide === 'front'
                      ? 'Gulshan Tailor Visiting Card Front'
                      : 'Gulshan Tailor Visiting Card Specialties Back'
                  }
                  className="aspect-[16/9] w-full rounded-xl bg-white object-contain"
                />

                <div className="mt-1.5 flex items-center justify-between px-1.5 pb-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#174B35]">
                    {cardSide === 'front' ? 'Card Front' : 'Specialties List'}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setCardSide((prev) =>
                        prev === 'front' ? 'back' : 'front'
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#087A45] px-2.5 py-0.5 text-[10px] font-bold text-white transition-colors hover:bg-[#E87932]"
                  >
                    <RefreshCw className="h-2.5 w-2.5" />
                    {cardSide === 'front' ? 'View Specialties' : 'View Front'}
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
