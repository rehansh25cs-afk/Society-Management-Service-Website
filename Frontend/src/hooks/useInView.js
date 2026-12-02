import { useEffect, useRef, useState } from 'react';

/**
 * Observes when an element enters the viewport for one-time scroll-in animations.
 * @param {object} options - IntersectionObserver options.
 * @param {number} [options.threshold=0.15] - Visibility ratio threshold.
 * @param {string} [options.rootMargin='0px 0px -40px 0px'] - Observer root margin.
 * @param {boolean} [options.triggerOnce=true] - Stop observing after first intersection.
 * @returns {[React.RefObject, boolean]} Ref to attach and visibility boolean.
 */
export function useInView({
  threshold = 0.15,
  rootMargin = '0px 0px -40px 0px',
  triggerOnce = true,
} = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) observer.unobserve(node);
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, isInView];
}
