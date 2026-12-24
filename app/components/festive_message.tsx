'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import poster from '@/public/img/poster_bioprom.jpeg';

export default function FestiveMessage() {
  const [isOpen, setIsOpen] = useState(true);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const dismissPoster = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismissPoster();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismissPoster, isOpen]);

  const transition = {
    duration: prefersReducedMotion ? 0 : 0.35,
    ease: 'easeOut' as const,
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReducedMotion ? 0 : 0.2 } }}
          transition={transition}
          role="presentation"
        >
          <motion.div
            className="relative my-auto flex max-h-[calc(100dvh-2rem)] max-w-full items-center justify-center rounded-2xl bg-white p-1.5 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/30 sm:rounded-3xl sm:p-2"
            initial={{
              opacity: 0,
              scale: prefersReducedMotion ? 1 : 0.92,
              y: prefersReducedMotion ? 0 : 24,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96, y: prefersReducedMotion ? 0 : 12 }}
            transition={transition}
            role="dialog"
            aria-modal="true"
            aria-label="Poster BIOPROM"
          >
            <Image
              src={poster}
              alt="Poster BIOPROM"
              priority
              sizes="(max-width: 768px) 92vw, 900px"
              className="h-auto max-h-[calc(100dvh-3rem)] w-auto max-w-[calc(100vw-2.5rem)] rounded-xl object-contain sm:max-w-[calc(100vw-5rem)] sm:rounded-2xl"
            />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismissPoster}
              aria-label="Fechar poster e continuar a navegar"
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-slate-950/75 text-white shadow-lg backdrop-blur transition duration-200 hover:scale-105 hover:bg-purple-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4 sm:top-4"
            >
              <X size={22} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
