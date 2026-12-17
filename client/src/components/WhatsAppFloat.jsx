import React from 'react';

const WHATSAPP_URL =
  'https://wa.me/919820108474?text=Hello%20Gulshan%20Tailor%2C%20I%20would%20like%20to%20enquire%20about%20tailoring.';

export const WhatsAppFloat = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gulshan Tailor on WhatsApp"
      title="Chat on WhatsApp (9820108474)"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6"
    >
      {/* Desktop hover label */}
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-[#174B35] px-3.5 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg ring-1 ring-[#E87932]/60 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
        WhatsApp Us
      </span>

      {/* Circular Sticky WhatsApp Button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(8,122,69,0.45)] ring-2 ring-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#087A45] group-hover:ring-[#E87932] group-active:scale-95">
        {/* Subtle pulse aura */}
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.6s]"
        />

        {/* Official WhatsApp SVG Icon */}
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.644 1.78 6.666L2.667 29.33l6.838-1.747A13.28 13.28 0 0 0 16.004 29.33C23.368 29.33 29.337 23.36 29.337 16S23.368 2.667 16.004 2.667zm0 24.44c-2.06 0-4.078-.553-5.84-1.598l-.418-.248-4.058 1.037 1.083-3.956-.272-.433a11.06 11.06 0 0 1-1.696-5.91c0-6.12 4.98-11.1 11.2-11.1 6.12 0 11.1 4.98 11.1 11.1 0 6.12-4.98 11.108-11.1 11.108zm6.093-8.323c-.334-.167-1.976-.975-2.282-1.086-.306-.112-.529-.167-.752.167-.223.334-.863 1.086-1.058 1.31-.195.222-.39.25-.724.083-.334-.167-1.41-.52-2.686-1.658-.993-.886-1.663-1.98-1.858-2.314-.195-.334-.02-.515.147-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.112-.222.056-.417-.028-.584-.083-.167-.752-1.811-1.03-2.48-.271-.651-.547-.563-.752-.573-.195-.01-.418-.012-.64-.012-.223 0-.585.084-.891.418-.306.334-1.17 1.142-1.17 2.786s1.198 3.232 1.365 3.455c.167.223 2.357 3.6 5.71 5.048.798.344 1.42.55 1.906.704.801.255 1.53.219 2.106.133.643-.096 1.976-.808 2.255-1.588.278-.78.278-1.449.195-1.588-.084-.14-.306-.223-.64-.39z" />
        </svg>
      </span>
    </a>
  );
};

export default WhatsAppFloat;
