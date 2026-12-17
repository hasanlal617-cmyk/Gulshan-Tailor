import React, { useEffect, useRef } from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Habib+Park+Shop+No+1+Opp+Jogeshwari+Railway+Station+West+Mumbai+400102';

const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Jogeshwari+Railway+Station+West+Mumbai+400102&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const LocationSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.location-reveal', {
        y: 24,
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
    <section id="location" ref={sectionRef} className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Left Shop Details & Visiting Card */}
          <div className="location-reveal min-w-0 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F8F7F2] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087A45]">
              <MapPin className="h-3.5 w-3.5 text-[#E87932]" />
              Showroom &amp; Workshop
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-[#174B35] sm:text-4xl">
              Visit Gulshan Tailor
            </h2>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-1 w-20 rounded-full bg-[#E87932]" />
              <span className="h-1 w-6 rounded-full bg-[#087A45]" />
            </div>

            <div className="mt-6 space-y-5 rounded-3xl border border-[#F1F1ED] bg-[#F8F7F2] p-5 shadow-sm sm:mt-7 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E87932]/15 text-[#E87932]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#087A45]">
                    Shop Address
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-[#252525]">
                    Habib Park Shop No. 1, Opp. Jogeshwari Rly Stn. (W),
                    <br />
                    Mumbai - 400 102.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#087A45]/10 text-[#087A45]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#087A45]">
                    Business Hours
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#252525]">
                    11:00 a.m. to 8:00 p.m.
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-[#E87932] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    Thursday Closed
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E87932]/15 text-[#E87932]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#087A45]">
                    Direct Phone
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-sm font-bold text-[#174B35] sm:flex-row sm:flex-wrap sm:gap-x-4">
                    <a href="tel:9820108474" className="hover:text-[#E87932]">
                      Juned U. Lal: 9820108474
                    </a>
                    <a href="tel:9820104696" className="hover:text-[#E87932]">
                      Zaid U. Lal: 9820104696
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-sm"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Map Embed */}
          <div className="location-reveal min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border-4 border-[#F8F7F2] bg-[#F8F7F2] shadow-[0_18px_45px_rgba(23,75,53,0.12)]">
              <iframe
                title="Gulshan Tailor Location Map - Jogeshwari West, Mumbai"
                src={MAPS_EMBED_URL}
                className="h-[280px] w-full border-0 sm:h-[380px] lg:h-[430px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#174B35] px-4 py-3 text-xs text-white sm:gap-3 sm:px-5">
                <span className="font-medium">
                  Landmark: Directly opposite Jogeshwari Railway Station (West)
                </span>
                <span className="font-bold text-[#F4A16B]">Mumbai 400102</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
