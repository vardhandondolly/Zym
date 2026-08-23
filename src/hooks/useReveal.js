import { useEffect, useRef } from "react";

// Attaches an IntersectionObserver to a ref and toggles `is-visible`
// once the element enters the viewport. Works together with the
// `.reveal` / `.fade-up` / `.fade-left` / `.fade-right` / `.scale-in`
// classes defined in index.css.
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      node.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}

export default useReveal;
