// Nav: hides when scrolling down, returns when scrolling up or at the end of the page.
const header = document.querySelector('.site-header');
if (header) {
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = Math.max(0, scrollY);
    const atEnd = y + innerHeight > document.documentElement.scrollHeight - 40;
    if (!atEnd && Math.abs(y - last) < 6) return;
    header.classList.toggle('is-hidden', y > last && y > 80 && !atEnd);
    last = y;
  }, { passive: true });
  // Keyboard users always see the link they are on.
  header.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) header.classList.remove('is-hidden'); });
}

// Private checkout: its status line sits above the quote, so bring results (receipt sent, error, expired) into view.
const quoteStatus = document.getElementById('quoteStatus');
if (quoteStatus) new MutationObserver(() => {
  const r = quoteStatus.getBoundingClientRect();
  if ((r.top < 0 || r.bottom > innerHeight) && !/^Cop(y|ied)/.test(quoteStatus.textContent)) quoteStatus.scrollIntoView({ block: 'center' });
}).observe(quoteStatus, { childList: true });
