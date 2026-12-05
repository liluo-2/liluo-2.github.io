// ===== DOM QUERIES =====
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightbox-img');
const lightboxClose   = document.getElementById('lightbox-close');
const photoItems      = document.querySelectorAll('.photo-item');
const heroImgWrap     = document.getElementById('hero-img-wrap');

// ===== PARALLAX — hero image on index =====
if (heroImgWrap) {
  window.addEventListener('scroll', function () {
    var scrolled = window.scrollY;
    // image moves at 40% of scroll speed — creates depth
    heroImgWrap.style.transform = 'translateY(' + (scrolled * 0.4) + 'px)';
  }, { passive: true });
}

// ===== FILM EFFECT — single click toggles vintage filter =====
// ===== LIGHTBOX — double click opens full screen =====
photoItems.forEach(function (item) {

  // single click: toggle film colour effect
  item.addEventListener('click', function (e) {
    item.classList.toggle('film-on');
  });

  // double click: open lightbox
  item.addEventListener('dblclick', function (e) {
    e.stopPropagation(); // prevent single-click also firing
    var img = item.querySelector('img');
    if (img) {
      openLightbox(img.src, img.alt);
      // remove film effect while viewing full screen
      item.classList.remove('film-on');
    }
  });

});

// ===== LIGHTBOX FUNCTIONS =====
function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// ===== NAV ACTIVE STATE — fallback via URL =====
var navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(function (link) {
  if (link.href === window.location.href) {
    link.classList.add('active');
  }
});

// ===== SCROLL FADE-IN — photo items and gallery cards =====
if ('IntersectionObserver' in window) {
  var fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  photoItems.forEach(function (item, i) {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.55s ease ' + (i * 0.07) + 's, transform 0.55s ease ' + (i * 0.07) + 's';
    fadeObserver.observe(item);
  });

  var galleryCards = document.querySelectorAll('.gallery-card');
  galleryCards.forEach(function (card, i) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.55s ease ' + (i * 0.12) + 's, transform 0.55s ease ' + (i * 0.12) + 's';
    fadeObserver.observe(card);
  });
}
