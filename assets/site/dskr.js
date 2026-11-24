/* DSKR Teknologi Indonesia — situs publik
   Perilaku: header, menu mobile, animasi GSAP (sama seperti kit Andromeda), slider Swiper.
   Tanpa dependensi jaringan: gsap, ScrollTrigger, Swiper dimuat dari assets/vendor. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: mengecil saat digulir ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 12) header.classList.add('is-stuck');
      else header.classList.remove('is-stuck');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var terbuka = !navMenu.classList.contains('hidden');
      navMenu.classList.toggle('hidden', terbuka);
      navToggle.setAttribute('aria-expanded', String(!terbuka));
    });
  }

  /* ---------- Tampilkan elemen yang disembunyikan untuk animasi ---------- */
  var hidden = document.querySelectorAll('.opacity-0');
  if (reduceMotion || !window.gsap) {
    hidden.forEach(function (el) { el.classList.remove('opacity-0'); });
  }

  /* ---------- Animasi GSAP (padanan kit Andromeda) ---------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    if (!reduceMotion) {
      /* Hero */
      if (document.querySelector('.banner-title')) {
        gsap.timeline()
          .fromTo('.banner-title', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5, delay: .3 })
          .fromTo('.banner-btn', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, '>-.4')
          .fromTo('.banner-note', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, '>-.35')
          .fromTo('.banner-img', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, '>-.45')
          .add(function () {
            hidden.forEach(function (el) { el.classList.remove('opacity-0'); });
          });
      }

      /* Elemen .animate: dari kiri / kanan / bawah */
      document.querySelectorAll('.animate').forEach(function (el) {
        var t = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top bottom' }
        });
        if (el.classList.contains('from-left')) t.from(el, { opacity: 0, x: -100 });
        else if (el.classList.contains('from-right')) t.from(el, { opacity: 0, x: 100 });
        else t.from(el, { opacity: 0, y: 100 });
      });

      /* Garis dekorasi latar */
      document.querySelectorAll('.bg-theme').forEach(function (el) {
        gsap.to(el, { scrollTrigger: { trigger: el, toggleClass: 'bg-animate', once: true } });
      });

      /* Parallax hero terhadap header */
      var banner = document.querySelector('.banner-content');
      if (banner && header) {
        gsap.timeline({
          ease: 'none',
          scrollTrigger: {
            trigger: banner,
            start: function () { return 'top ' + header.clientHeight; },
            end: function () { return '+=' + banner.offsetHeight; },
            scrub: true
          }
        }).to(banner, { y: -40 });
      }
    } else {
      hidden.forEach(function (el) { el.classList.remove('opacity-0'); });
    }
  }

  /* ---------- Slider ---------- */
  if (window.Swiper) {
    var bar = function (name) {
      var el = document.querySelector('[data-pagination="' + name + '"]');
      return el || false;
    };

    var brands = document.querySelector('.brands-slider');
    if (brands) {
      new Swiper(brands, {
        loop: true,
        speed: 600,
        spaceBetween: 8,
        autoplay: reduceMotion ? false : { delay: 2600, disableOnInteraction: false },
        slidesPerView: 2,
        breakpoints: {
          540: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          992: { slidesPerView: 6 }
        }
      });
    }

    var features = document.querySelector('.features-slider');
    if (features) {
      new Swiper(features, {
        loop: true,
        speed: 500,
        slidesPerView: 1,
        spaceBetween: 0,
        pagination: {
          el: bar('features'),
          clickable: true,
          bulletClass: 'slider-dot',
          bulletActiveClass: 'slider-dot-active'
        },
        breakpoints: {
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 }
        }
      });
    }

    var faq = document.querySelector('.faq-slider');
    if (faq) {
      new Swiper(faq, {
        speed: 500,
        slidesPerView: 1,
        autoHeight: true,
        pagination: {
          el: bar('faq'),
          clickable: true,
          bulletClass: 'slider-dot',
          bulletActiveClass: 'slider-dot-active'
        }
      });
    }
  }

  /* ---------- Tahun di footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();