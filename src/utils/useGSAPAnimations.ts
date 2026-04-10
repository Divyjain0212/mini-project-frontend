import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

/* ─────────────────────────────────────────────
   Utility: Split text into individual char spans
   ───────────────────────────────────────────── */
function splitIntoChars(el: HTMLElement): HTMLSpanElement[] {
  const text = el.innerText;
  el.innerHTML = '';
  return Array.from(text).map((char) => {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    span.style.overflow = 'hidden';
    span.textContent = char === ' ' ? '\u00A0' : char;
    el.appendChild(span);
    return span;
  });
}

/* ─────────────────────────────────────────────
   Utility: Split text into word spans
   ───────────────────────────────────────────── */
function splitIntoWords(el: HTMLElement): HTMLSpanElement[] {
  const words = el.innerText.split(' ');
  el.innerHTML = '';
  return words.map((word, i) => {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    span.style.overflow = 'hidden';
    span.textContent = word;
    if (i < words.length - 1) span.style.marginRight = '0.3em';
    el.appendChild(span);
    return span;
  });
}

export const useGSAPAnimations = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ═══════════════════════════════════════════
         1. SCROLL PROGRESS BAR
         ═══════════════════════════════════════════ */
      const progressBar = document.querySelector<HTMLElement>('#scroll-progress-bar');
      if (progressBar) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
          },
        });
      }

      /* ═══════════════════════════════════════════
         2. HERO — DRAMATIC CHARACTER SPLIT ENTRANCE
         ═══════════════════════════════════════════ */
      const heroTitle = document.querySelector<HTMLElement>('[data-gsap="hero-title"]');
      if (heroTitle) {
        const chars = splitIntoChars(heroTitle);
        gsap.fromTo(
          chars,
          { opacity: 0, y: 80, rotateX: -90, filter: 'blur(8px)' },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            filter: 'blur(0px)',
            duration: 0.7,
            ease: 'expo.out',
            stagger: { each: 0.025, from: 'start' },
            delay: 0.2,
          }
        );
      }

      /* ═══════════════════════════════════════════
         3. HERO BADGE — SPRING POP-IN
         ═══════════════════════════════════════════ */
      const heroBadge = document.querySelector<HTMLElement>('[data-gsap="hero-badge"]');
      if (heroBadge) {
        gsap.fromTo(
          heroBadge,
          { opacity: 0, scale: 0.3, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)', delay: 0.05 }
        );
      }

      /* ═══════════════════════════════════════════
         4. HERO BUTTONS — STAGGERED RISE
         ═══════════════════════════════════════════ */
      const heroButtons = document.querySelectorAll<HTMLElement>('[data-gsap="hero-btn"]');
      gsap.fromTo(
        heroButtons,
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.5)',
          stagger: 0.15,
          delay: 0.6,
        }
      );

      /* ═══════════════════════════════════════════
         5. STATS — SCRUB-LINKED SCALE + COUNT-UP
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="stat"]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.4, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.6)',
            delay: 0.8 + i * 0.12,
          }
        );
      });

      /* ═══════════════════════════════════════════
         6. PARALLAX — FLOATING HERO ORBS
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="orb"]').forEach((orb, i) => {
        const speed = i % 2 === 0 ? -120 : 80;
        gsap.to(orb, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: orb.closest('section') || document.body,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      });

      /* ═══════════════════════════════════════════
         7. SECTION HEADINGS — WORD SPLIT REVEAL
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="heading-split"]').forEach((el) => {
        const words = splitIntoWords(el);
        gsap.fromTo(
          words,
          { opacity: 0, y: 50, skewY: 5 },
          {
            opacity: 1,
            y: 0,
            skewY: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      /* ═══════════════════════════════════════════
         8. CLIP-PATH REVEAL — sections, images
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="clip-reveal"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      /* ═══════════════════════════════════════════
         9. FADE-SLIDE-UP — generic reveal elements
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60, filter: 'blur(4px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      /* ═══════════════════════════════════════════
         10. STAGGERED CARD GRID — scale+fade
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="stagger"]').forEach((container) => {
        const children = Array.from(container.children) as HTMLElement[];
        gsap.fromTo(
          children,
          { opacity: 0, y: 50, scale: 0.92, rotateY: 8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateY: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: { each: 0.1, from: 'start' },
            scrollTrigger: {
              trigger: container,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      /* ═══════════════════════════════════════════
         11. MAGNETIC BUTTONS — cursor-attracted hover
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="magnetic"]').forEach((btn) => {
        const strength = 0.35;

        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (e.clientX - cx) * strength;
          const dy = (e.clientY - cy) * strength;
          gsap.to(btn, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
        };

        const onLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        };

        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
        // store for cleanup
        (btn as any)._gsapMagneticHandlers = { onMove, onLeave };
      });

      /* ═══════════════════════════════════════════
         12. SLIDE FROM LEFT — section headers
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="slide-left"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -80, filter: 'blur(6px)' },
          {
            opacity: 1,
            x: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      /* ═══════════════════════════════════════════
         13. COUNTER — count-up animation on scroll
         ═══════════════════════════════════════════ */
      document.querySelectorAll<HTMLElement>('[data-gsap="counter"]').forEach((el) => {
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const suffix = el.getAttribute('data-suffix') || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent =
              (Number.isInteger(target)
                ? Math.round(obj.val).toLocaleString()
                : obj.val.toFixed(1)) + suffix;
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        });
      });

      /* ═══════════════════════════════════════════
         14. FOOTER — clip-path bottom reveal
         ═══════════════════════════════════════════ */
      const footer = document.querySelector<HTMLElement>('footer');
      if (footer) {
        gsap.fromTo(
          footer,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footer,
              start: 'top 95%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      /* ═══════════════════════════════════════════
         15. PINNED SECTION TIMELINE (hero features)
             Each card animates as you scroll through
         ═══════════════════════════════════════════ */
      const pinnedSection = document.querySelector<HTMLElement>('[data-gsap="pinned"]');
      if (pinnedSection) {
        const cards = pinnedSection.querySelectorAll<HTMLElement>('[data-gsap="pin-card"]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinnedSection,
            start: 'top 20%',
            end: `+=${cards.length * 200}`,
            scrub: 1,
            pin: true,
          },
        });
        cards.forEach((card, i) => {
          tl.fromTo(
            card,
            { opacity: 0, x: 100, scale: 0.85 },
            { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power2.out' },
            i * 0.5
          );
        });
      }
    });

    return () => {
      // Cleanup magnetic listeners
      document.querySelectorAll<HTMLElement>('[data-gsap="magnetic"]').forEach((btn) => {
        const handlers = (btn as any)._gsapMagneticHandlers;
        if (handlers) {
          btn.removeEventListener('mousemove', handlers.onMove);
          btn.removeEventListener('mouseleave', handlers.onLeave);
        }
      });
      ctx.revert();
    };
  }, []);
};
