import { useEffect } from "react";

export default function usePageMotion(mainRef, slug) {
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        const groups = new Map();
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (target.matches(":focus-within") || preference.matches) continue;
          const index = groups.get(target.parentElement) || 0;
          groups.set(target.parentElement, index + 1);
          const animation = target.animate(
            [
              { opacity: 0, translate: "0 24px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 610,
              delay: Math.min(index, 3) * 80,
              easing: "cubic-bezier(.2,.8,.2,1)",
              fill: "backwards",
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { rootMargin: "0px 0px 24px" },
    );

    const main = mainRef.current;
    function stop() {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }
    function setup() {
      stop();
      if (preference.matches) return;
      for (const item of main.querySelectorAll(
        ".reveal, [data-stagger] > *, .section-title",
      )) {
        // Pre-rendered content may already be on screen before React starts.
        if (
          item.parentElement.closest(".reveal") ||
          item.getBoundingClientRect().top < window.innerHeight
        )
          continue;
        observer.observe(item);
      }
    }
    setup();
    preference.addEventListener("change", setup);
    return () => {
      preference.removeEventListener("change", setup);
      stop();
    };
  }, [mainRef, slug]);
}
