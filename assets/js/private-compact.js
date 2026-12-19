/* Open the relevant enquiry or approved-quote panel from a direct link. */
(() => {
  const openPanel = () => {
    if (!['#enquiry', '#checkout'].includes(window.location.hash)) return;
    const panel = document.getElementById(window.location.hash.slice(1));
    if (panel instanceof HTMLDetailsElement) panel.open = true;
  };
  document.querySelectorAll('a[href="#enquiry"], a[href="#checkout"]').forEach(link => {
    link.addEventListener('click', () => {
      const panel = document.getElementById(link.getAttribute('href').slice(1));
      if (panel instanceof HTMLDetailsElement) panel.open = true;
    });
  });
  window.addEventListener('hashchange', openPanel);
  openPanel();
})();
