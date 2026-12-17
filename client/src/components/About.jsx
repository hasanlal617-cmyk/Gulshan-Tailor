
import React, { useEffect, useRef } from 'react';
import { Award, CheckCircle2, Scissors } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  'Specialists in Kurta & Paijama, Kurta & Salwar, and Kurta & Pant Suits',
  'Authentic Pathani Suit, Aligadh Suit, Chudidar Suit & Kurta Embroidery',
  'Quality Suiting & Shirting Material plus formal shirt, trouser & suit stitching',
  'In-store traditional essentials: Lungies, Rumal, Topi, Show Button & Attar',
];

// GitHub Pages compatible image paths
const IMAGE_BASE = `${import.meta.env.BASE_URL}images/`;

export const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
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
    <section id="about" ref={sectionRef} className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">

        {/* Left Image Collage */}
        <div className="about-reveal relative min-w-0 lg:col-span-6">
          <div className="grid grid-cols-12 gap-3 sm:gap-4">

            <div className="col-span-7 overflow-hidden rounded-2xl border border-[#F1F1ED] bg-[#F8F7F2] shadow-lg sm:rounded-3xl">
              <img
                src={`${IMAGE_BASE}shopfront.jpg`}
                alt="Gulshan Tailor Jogeshwari West Shopfront"
                className="h-72 w-full object-cover object-top transition-transform duration-500 hover:scale-105 sm:h-96"
              />
            </div>

            <div className="col-span-5 grid h-72 grid-rows-2 gap-3 sm:h-96 sm:gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#F1F1ED] bg-[#F8F7F2] shadow-md">
                <img
                  src={`${IMAGE_BASE}shop-kurtas.jpg`}
                  alt="Custom stitched kurtas on display"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-[#F1F1ED] bg-[#174B35] shadow-md">
                <img
                  src={`${IMAGE_BASE}cat-suiting-shirting.jpg`}
                  alt="Tailoring suiting, shirting material, brass shears and measuring tape"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#174B35]/95 via-[#174B35]/70 to-transparent p-2.5 sm:p-3.5">
                  <p className="text-xs font-extrabold text-white sm:text-sm">
                    7+ Ethnic &amp; Formal
                  </p>
                  <p className="line-clamp-1 text-[10px] font-medium text-[#F4A16B] sm:text-xs">
                    Kurta, Pathani, Aligadh &amp; Suiting
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Back Visiting Card Reference Strip */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-[#087A45]/20 bg-[#F8F7F2] p-3 shadow-sm">
            <div className="grid items-center gap-3 sm:grid-cols-12">

              <div className="sm:col-span-5">
                <img
                  src={`${IMAGE_BASE}visiting-card-back.jpg`}
                  alt="Gulshan Tailor Specialties List on Official Card"
                  className="w-full rounded-xl border border-[#F1F1ED] bg-white object-contain shadow-sm"
                />
              </div>

              <div className="sm:col-span-7">
                <div className="flex items-center gap-2">
                  <img
                    src={`${IMAGE_BASE}gt-monogram.png`}
                    alt="GT Monogram"
                    className="h-8 w-auto rounded bg-white p-0.5 shadow-sm"
                  />
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#087A45]">
                    Official Shop Offerings
                  </p>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-[#252525]/80">
                  From bespoke traditional suits &amp; kurta embroidery to suiting,
                  shirting material, and authentic accessories—everything stitched and
                  curated in one shop.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Copy */}
        <div className="about-reveal min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F8F7F2] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087A45]">
            <Scissors className="h-3.5 w-3.5 text-[#E87932]" />
            About Gulshan Tailor
          </div>

          <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#087A45] sm:text-4xl">
            Your Local Tailoring &amp; Alteration Specialist
          </h2>

          <div className="mt-3 flex items-center gap-2">
            <span className="h-1 w-20 rounded-full bg-[#E87932]" />
            <span className="h-1 w-6 rounded-full bg-[#087A45]" />
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#252525]/85">
            At <strong className="text-[#174B35]">Gulshan Tailor</strong>, located right
            opposite Jogeshwari Railway Station (West), our craft blends classic Indian
            ethnic tailoring with everyday formal precision. Led by{' '}
            <strong className="text-[#174B35]">Juned U. Lal</strong> &amp;{' '}
            <strong className="text-[#174B35]">Zaid U. Lal</strong>, we specialize in
            custom-stitched <strong className="text-[#252525]">Kurta &amp; Paijama</strong>,{' '}
            <strong className="text-[#252525]">Salwar</strong>,{' '}
            <strong className="text-[#252525]">Pathani</strong>,{' '}
            <strong className="text-[#252525]">Aligadh</strong>, and{' '}
            <strong className="text-[#252525]">Chudidar Suits</strong> alongside refined{' '}
            <strong className="text-[#252525]">Kurta Embroidery</strong>.
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#252525]/85">
            Alongside custom stitching and accurate alterations, our showroom also stocks
            quality <strong className="text-[#174B35]">Suiting &amp; Shirting Material</strong>{' '}
            and traditional essentials including{' '}
            <strong className="text-[#E87932]">
              Lungies, Rumal, Topi, Show Buttons &amp; Attar
            </strong>
            —making Gulshan Tailor a complete destination for your wardrobe.
          </p>

          <ul className="mt-7 space-y-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#087A45]" />
                <span className="text-sm font-medium text-[#252525] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#F1F1ED] pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#087A45]/10 text-[#087A45]">
                <Award className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm font-bold text-[#174B35]">
                  Juned U. Lal &amp; Zaid U. Lal
                </p>
                <p className="text-xs font-semibold text-[#E87932]">
                  Master Tailors &amp; Proprietors
                </p>
              </div>
            </div>

            <a
              href="#services"
              className="btn-brand-primary inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold sm:ml-auto sm:w-auto sm:py-2.5"
            >
              View All Specialties
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
