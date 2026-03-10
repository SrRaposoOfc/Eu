(function () {
  const modal = document.getElementById('modal-cv');
  const cvTrigger = document.querySelector('[data-cv-trigger]');
  const pdfTriggers = document.querySelectorAll('[data-pdf-trigger]');
  const closeButtons = document.querySelectorAll('[data-modal-close]');
  const backdrop = document.querySelector('.modal-backdrop');
  const pdfIframe = document.getElementById('cv-iframe');
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');

  function isMobile() {
    return window.matchMedia('(max-width: 768px)').matches;
  }

  function openPdf(path) {
    if (isMobile()) {
      window.open(path, '_blank', 'noopener,noreferrer');
      return;
    }
    pdfIframe.src = path;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePdf() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(function () {
      pdfIframe.src = '';
    }, 300);
  }

  if (cvTrigger) {
    cvTrigger.addEventListener('click', function () {
      openPdf('Curriculo.pdf');
    });
  }

  pdfTriggers.forEach(function (el) {
    el.addEventListener('click', function () {
      var path = el.getAttribute('data-pdf');
      if (path) openPdf(path);
    });
  });

  closeButtons.forEach(function (el) {
    el.addEventListener('click', closePdf);
  });

  if (backdrop) {
    backdrop.addEventListener('click', closePdf);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closePdf();
    }
  });

  const videoModal = document.getElementById('modal-video');
  const videoTriggers = document.querySelectorAll('[data-video-trigger]');
  const videoCloseButtons = document.querySelectorAll('[data-video-close]');
  const videoBackdrop = videoModal ? videoModal.querySelector('.modal-backdrop') : null;
  const videoPlayer = document.getElementById('modal-video-player');

  function openVideo(src) {
    if (!videoPlayer || !videoModal) return;
    videoPlayer.src = src;
    videoPlayer.muted = true;
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    videoPlayer.play();
  }

  function closeVideo() {
    if (!videoModal) return;
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (videoPlayer) {
      videoPlayer.pause();
      videoPlayer.removeAttribute('src');
      videoPlayer.load();
    }
  }

  videoTriggers.forEach(function (el) {
    el.addEventListener('click', function () {
      var src = el.getAttribute('data-video');
      if (src) openVideo(src);
    });
  });

  videoCloseButtons.forEach(function (el) {
    el.addEventListener('click', closeVideo);
  });

  if (videoBackdrop) {
    videoBackdrop.addEventListener('click', closeVideo);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && videoModal && videoModal.classList.contains('is-open')) {
      closeVideo();
    }
  });

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', nav.classList.contains('nav-open'));
    });
  }

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 768 && nav) {
        nav.classList.remove('nav-open');
      }
    });
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.sobre, .projetos, .habilidades, .contato').forEach(function (section) {
    section.classList.add('animate-in');
    observer.observe(section);
  });

  document.querySelectorAll('.projeto-card').forEach(function (card, i) {
    card.classList.add('animate-in');
    card.style.transitionDelay = (i % 4) * 0.08 + 's';
    observer.observe(card);
  });

  document.querySelectorAll('.badge').forEach(function (badge, i) {
    badge.classList.add('animate-in');
    badge.style.transitionDelay = Math.min(i * 0.05, 0.35) + 's';
    observer.observe(badge);
  });
})();
