// ===== Side navigation =====
function setNav(open) {
  const hamburger = document.querySelector('.hamburger');
  const sidenav = document.getElementById('mySidenav');
  if (!hamburger || !sidenav) return;

  hamburger.classList.toggle('active', open);
  sidenav.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

function openNav() {
  const sidenav = document.getElementById('mySidenav');
  setNav(!(sidenav && sidenav.classList.contains('open')));
}

function closeNav() {
  setNav(false);
}

document.addEventListener('DOMContentLoaded', () => {
  const sidenav = document.getElementById('mySidenav');
  const hamburger = document.querySelector('.hamburger');

  // Close the menu with Escape and return focus to the button
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidenav && sidenav.classList.contains('open')) {
      closeNav();
      if (hamburger) hamburger.focus();
    }
  });

  // Close the menu when clicking outside of it. The click only closes the
  // menu; it must not also follow a link hidden behind the dimmed page.
  document.addEventListener('click', (e) => {
    if (!sidenav || !sidenav.classList.contains('open')) return;
    if (sidenav.contains(e.target) || (hamburger && hamburger.contains(e.target))) return;
    e.preventDefault();
    e.stopPropagation();
    closeNav();
  }, true);

  // Highlight the link for the current page
  if (sidenav) {
    const page = (decodeURIComponent(location.pathname).split('/').pop() || 'index.html').replace(/\.html$/i, '');
    sidenav.querySelectorAll('a').forEach((link) => {
      if (link.getAttribute('href').replace(/\.html$/i, '') === page) {
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // ===== Resume download button =====
  const downloadButton = document.getElementById('downloadButton');
  if (downloadButton) {
    downloadButton.addEventListener('click', () => {
      const downloadLink = document.createElement('a');
      downloadLink.href = 'resume.pdf';
      downloadLink.download = 'Holden_Weber_Resume.pdf';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    });
  }

  // ===== Blog: fallback for cover images hosted on other sites =====
  document.querySelectorAll('.post-image').forEach((img) => {
    const useFallback = () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = '1';
      img.src = 'images/og-default.jpg';
    };
    img.addEventListener('error', useFallback);
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) useFallback();
  });

  // ===== Blog: search =====
  const search = document.getElementById('post-search');
  if (search) {
    const cards = Array.from(document.querySelectorAll('.post-card'));
    const status = document.getElementById('search-status');
    const text = cards.map((card) => card.textContent.toLowerCase().replace(/\s+/g, ' '));

    const filter = () => {
      const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let shown = 0;
      cards.forEach((card, i) => {
        const match = terms.every((t) => text[i].includes(t));
        card.hidden = !match;
        if (match) shown++;
      });
      if (status) {
        status.textContent = terms.length === 0 ? ''
          : shown === 0 ? 'No posts match your search.'
          : `${shown} post${shown === 1 ? '' : 's'} found`;
      }
    };
    search.addEventListener('input', filter);
    filter();
  }
});
