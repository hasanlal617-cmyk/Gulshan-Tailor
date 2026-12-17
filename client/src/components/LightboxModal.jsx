import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Calendar, Tag } from 'lucide-react';

export const LightboxModal = ({ items, currentIndex, onClose, onNavigate }) => {
  const item = currentIndex !== null ? items[currentIndex] : null;

  useEffect(() => {
    if (currentIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  const formattedDate = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#174B35]/90 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto rounded-2xl bg-white shadow-2xl sm:rounded-3xl md:flex-row md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#174B35] shadow-md transition-colors hover:bg-[#E87932] hover:text-white sm:right-4 sm:top-4 sm:h-10 sm:w-10"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Stage */}
        <div className="relative flex flex-1 items-center justify-center bg-[#F8F7F2] p-3 sm:p-6">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="max-h-[46vh] w-auto rounded-xl object-contain shadow-sm sm:max-h-[60vh] sm:rounded-2xl md:max-h-[82vh]"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((currentIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#087A45] shadow-lg transition-all hover:bg-[#E87932] hover:text-white sm:left-3 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#087A45] shadow-lg transition-all hover:bg-[#E87932] hover:text-white sm:right-3 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </>
          )}
        </div>

        {/* Details Panel */}
        <div className="flex w-full flex-col justify-between border-t border-[#F1F1ED] bg-white p-5 sm:p-6 md:w-80 md:border-l md:border-t-0">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#087A45]/10 px-3 py-1 text-xs font-bold text-[#087A45]">
              <Tag className="h-3.5 w-3.5 text-[#E87932]" />
              {item.category}
            </span>

            <h3 className="mt-4 text-xl font-extrabold text-[#174B35]">
              {item.title}
            </h3>

            <div className="mt-2 h-1 w-12 rounded-full bg-[#E87932]" />

            <p className="mt-4 text-sm leading-relaxed text-[#252525]/80">
              {item.description ||
                'Tailored with precision at Gulshan Tailor, Jogeshwari West, Mumbai.'}
            </p>
          </div>

          <div className="mt-6 space-y-4 border-t border-[#F1F1ED] pt-4">
            {formattedDate && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#252525]/60">
                <Calendar className="h-4 w-4 text-[#E87932]" />
                <span>Added {formattedDate}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-xs font-semibold text-[#174B35]">
              <span>
                {currentIndex + 1} of {items.length}
              </span>
              <a
                href="#contact"
                onClick={onClose}
                className="btn-brand-primary rounded-lg px-4 py-2 text-xs font-bold"
              >
                Book Similar Stitch
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;
