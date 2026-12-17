
import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Image as ImageIcon,
  Loader2,
  Sparkles,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import api from '../api/axios';
import LightboxModal from './LightboxModal';

gsap.registerPlugin(ScrollTrigger);

// Resolve image URLs for GitHub Pages and local development
export const resolveGalleryImageUrl = (imageUrl) => {
  if (!imageUrl) return '';

  // Keep Cloudinary and other absolute URLs unchanged
  if (/^(https?:|data:|blob:)/i.test(imageUrl)) {
    return imageUrl;
  }

  // Remove leading slashes
  const cleanPath = imageUrl.replace(/^\/+/, '');

  // Fix local public images for GitHub Pages
  if (cleanPath.startsWith('images/')) {
    return `${import.meta.env.BASE_URL}${cleanPath}`;
  }

  return imageUrl;
};

export const GALLERY_CATEGORIES = [
  'All',
  'Kurta & Paijama Suit',
  'Kurta & Salwar Suit',
  'Kurta Embroidery',
  'Kurta & Pant',
  'Pathani Suit',
  'Aligadh Suit',
  'Chudidar Suit',
  'Lungies - Rumal - Topi',
  'Show Button & Attar',
  'Suiting, Shirting Material',
];

export const GallerySection = () => {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const filterScrollRef = useRef(null);

  // Scroll category filters
  const scrollFilters = (direction) => {
    if (!filterScrollRef.current) return;

    filterScrollRef.current.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    });
  };

  // Fetch gallery data from backend
  const fetchGallery = async (category) => {
    setLoading(true);

    try {
      const params =
        category && category !== 'All'
          ? { category }
          : {};

      const { data } = await api.get('/gallery', { params });

      const sorted = [...(data.items || [])]
        .sort(
          (a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .map((item) => ({
          ...item,
          imageUrl: resolveGalleryImageUrl(item.imageUrl),
        }));

      setItems(sorted);
    } catch (error) {
      console.error('Gallery loading error:', error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Load gallery whenever category changes
  useEffect(() => {
    fetchGallery(activeCategory);
  }, [activeCategory]);

  // GSAP gallery animation
  useEffect(() => {
    if (loading || items.length === 0 || !gridRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.gallery-card', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, gridRef);

    return () => ctx.revert();
  }, [loading, items, activeCategory]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F8F7F2] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087A45]">
              <Sparkles className="h-3.5 w-3.5 text-[#E87932]" />
              Our Craftsmanship Portfolio
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-[#174B35] sm:text-4xl">
              Tailoring Gallery &amp; Recent Work
            </h2>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-1 w-20 rounded-full bg-[#E87932]" />
              <span className="h-1 w-8 rounded-full bg-[#087A45]" />
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#252525]/75">
            Browse our latest stitching highlights, custom shirts,
            trousers, formal suits, traditional wear, and precision
            alteration work—newest showcases first.
          </p>
        </div>

        {/* Category Filters */}
        <div className="relative mt-8 flex items-center gap-1.5 sm:mt-10 sm:gap-2">

          <button
            type="button"
            onClick={() => scrollFilters(-1)}
            aria-label="Scroll categories left"
            className="inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-xl border border-[#087A45]/20 bg-[#F8F7F2] text-[#174B35] shadow-sm transition-colors hover:border-[#E87932] hover:bg-[#E87932] hover:text-white sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={filterScrollRef}
            className="no-scrollbar flex flex-1 flex-nowrap items-center gap-2 overflow-x-auto px-0.5 py-1.5 sm:gap-2.5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold tracking-wide transition-all duration-200 sm:px-4 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? 'bg-[#087A45] text-white shadow-md ring-2 ring-[#E87932] ring-offset-2'
                      : 'border border-[#087A45]/25 bg-[#F8F7F2] text-[#174B35] hover:border-[#087A45] hover:bg-[#087A45] hover:text-white'
                  }`}
                >
                  {category}

                  {isActive && (
                    <span className="ml-2 inline-block h-2 w-2 rounded-full bg-[#E87932]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollFilters(1)}
            aria-label="Scroll categories right"
            className="inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-xl border border-[#087A45]/20 bg-[#F8F7F2] text-[#174B35] shadow-sm transition-colors hover:border-[#E87932] hover:bg-[#E87932] hover:text-white sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="mt-14 flex flex-col items-center justify-center py-16 text-[#174B35]">
            <Loader2 className="h-8 w-8 animate-spin text-[#E87932]" />

            <p className="mt-3 text-sm font-semibold">
              Loading tailoring portfolio...
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#087A45]/30 bg-[#F8F7F2] p-12 text-center">
            <ImageIcon className="mx-auto h-10 w-10 text-[#E87932]" />

            <h3 className="mt-3 text-lg font-bold text-[#174B35]">
              No showcases in &ldquo;{activeCategory}&rdquo; yet
            </h3>

            <p className="mt-1 text-sm text-[#252525]/70">
              Select another category or upload new designs from the
              Admin Dashboard.
            </p>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          >
            {items.map((item, index) => (
              <article
                key={item._id || item.id || index}
                onClick={() => setLightboxIndex(index)}
                className="gallery-card group cursor-pointer overflow-hidden rounded-2xl border border-[#F1F1ED] bg-[#F8F7F2] shadow-[0_8px_24px_rgba(23,75,53,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#087A45] hover:shadow-[0_20px_40px_rgba(8,122,69,0.14)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-white">

                  <img
                    src={item.imageUrl}
                    alt={item.title || 'Gulshan Tailor showcase'}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    onError={(event) => {
                      console.error(
                        'Gallery image failed to load:',
                        item.imageUrl
                      );
                    }}
                  />

                  {/* Category Pill */}
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#174B35]/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    {item.category}
                  </span>

                  {/* Featured Badge */}
                  {item.featured && (
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-[#E87932] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                      Featured
                    </span>
                  )}

                  {/* Hover Zoom Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#174B35]/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#174B35] shadow-lg">
                      <Expand className="h-3.5 w-3.5 text-[#E87932]" />
                      View Details
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="bg-white p-5">
                  <h3 className="line-clamp-1 text-base font-bold text-[#174B35] transition-colors group-hover:text-[#E87932]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#252525]/75 sm:text-sm">
                    {item.description ||
                      'Bespoke tailoring crafted at Gulshan Tailor, Jogeshwari West.'}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <LightboxModal
        items={items}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
};

export default GallerySection;
