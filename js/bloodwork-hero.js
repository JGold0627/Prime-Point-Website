/* A quiet background film with a real poster and reduced-motion support. */
(() => {
  const film = document.querySelector('.bw-reference-video');
  if (!film) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  let inView = !('IntersectionObserver' in window);
  let failed = false;
  let pendingPlay = false;
  film.muted = true;

  const shouldPlay = () => !reducedMotion.matches && !connection?.saveData && !document.hidden && inView && !failed;

  async function syncPlayback() {
    if (!shouldPlay()) {
      film.pause();
      return;
    }
    if (pendingPlay) return;
    if (!film.getAttribute('src')) film.src = film.dataset.src;
    pendingPlay = true;
    try {
      await film.play();
      if (!shouldPlay()) film.pause();
    } catch {
      // Keep the poster visible if the browser blocks autoplay.
    } finally {
      pendingPlay = false;
    }
  }

  film.addEventListener('playing', () => {
    film.classList.add('has-frame');
  });
  film.addEventListener('error', () => {
    failed = true;
    film.classList.remove('has-frame');
  });
  reducedMotion.addEventListener('change', syncPlayback);
  connection?.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  window.addEventListener('pageshow', syncPlayback);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: .05 }).observe(film.closest('.bw-reference'));
  }
  syncPlayback();
})();
