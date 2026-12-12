/**
 * Background loop videos ([data-loop-video]): silent, play only while on screen,
 * and stay on the poster frame when the visitor prefers reduced motion.
 */
export function loopVideos() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll<HTMLVideoElement>('[data-loop-video]').forEach((v) => {
    if (v.dataset.loopReady) return;
    v.dataset.loopReady = '1';
    const sync = () => { if (reduce.matches) v.pause(); };
    sync();
    reduce.addEventListener('change', sync);
    new IntersectionObserver(([e]) => {
      if (reduce.matches) return;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.05 }).observe(v);
  });
}
