/* DSKR Teknologi Indonesia — situs publik
   Perilaku disalin dari kit Andromeda (andromeda-v1.0.0):
   - Header: header-sticky + unpinned (sembunyi saat menggulir ke bawah)
   - GSAPWrapper: .fade, .animate (from-left/from-right/bawah), .bg-theme
   - HomeBanner: timeline judul/tombol/gambar + parallax bg, konten, lingkaran
   - Banner halaman dalam: .banner-regular-title, .breadcrumb, parallax lingkaran
   - Slider: brands, features, FAQ — pagination dynamicBullets seperti kit
   Tanpa jaringan: gsap, ScrollTrigger, Swiper dimuat dari assets/vendor. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.header');

  /* ---------- Header: sticky + sembunyi saat menggulir ke bawah ---------- */
  if (header) {
    var prevScroll = 0;
    var direction = null;
    var headerUpdate = function () {
      var scrollY = window.pageYOffset;
      var headerHeight = header.clientHeight + 200;

      if (scrollY > 0) header.classList.add('header-sticky');
      else header.classList.remove('header-sticky');

      if (scrollY > headerHeight) {
        direction = prevScroll > scrollY ? -1 : 1;
        prevScroll = scrollY;
      } else {
        direction = null;
      }

      header.classList.toggle('unpinned', direction === 1);
    };

    headerUpdate();
    window.addEventListener('scroll', headerUpdate, { passive: true });
    window.addEventListener('resize', headerUpdate);
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    var setMenu = function (terbuka) {
      navMenu.classList.toggle('hidden', !terbuka);
      navToggle.setAttribute('aria-expanded', String(terbuka));
    };

    navToggle.addEventListener('click', function () {
      setMenu(navMenu.classList.contains('hidden'));
    });

    /* Esc menutup menu dan mengembalikan fokus ke tombolnya. */
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || navMenu.classList.contains('hidden')) return;
      setMenu(false);
      navToggle.focus();
    });

    /* Klik di luar menu menutup menu, tanpa merebut fokus keyboard. */
    document.addEventListener('click', function (event) {
      if (navMenu.classList.contains('hidden')) return;
      if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;
      setMenu(false);
    });

    /* Menu tidak boleh tertinggal terbuka saat layar dilebarkan. */
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 992) setMenu(false);
    });
  }

  /* ---------- Tampilkan semua elemen animasi bila animasi dimatikan ---------- */
  var revealAll = function () {
    document.querySelectorAll('.opacity-0, .fade, .animate').forEach(function (el) {
      el.classList.remove('opacity-0');
      el.style.opacity = '';
    });
  };

  /* ---------- Animasi GSAP ---------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    if (reduceMotion) {
      revealAll();
    } else {
      /* GSAPWrapper: .fade cukup dipudarkan masuk */
      document.querySelectorAll('.fade').forEach(function (el) {
        gsap.to(el, { opacity: 1, scrollTrigger: el, duration: .3 });
      });

      /* GSAPWrapper: .animate dari kiri / kanan / bawah */
      document.querySelectorAll('.animate').forEach(function (el) {
        var t = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top bottom' }
        });
        if (el.classList.contains('from-left')) t.from(el, { opacity: 0, x: -100 });
        else if (el.classList.contains('from-right')) t.from(el, { opacity: 0, x: 100 });
        else t.from(el, { opacity: 0, y: 100 });
      });

      /* GSAPWrapper: garis dekorasi latar tumbuh sekali */
      document.querySelectorAll('.bg-theme').forEach(function (el) {
        gsap.to(el, { scrollTrigger: { trigger: el, toggleClass: 'bg-animate', once: true } });
      });

      /* HomeBanner: judul, tombol, gambar */
      var banner = document.querySelector('.banner');
      var bannerBg = document.querySelector('.banner-bg');
      var bannerContent = document.querySelector('.banner-content');

      if (banner && bannerBg && bannerContent) {
        var tl = gsap.timeline();
        tl.fromTo('.banner-title', { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: .5, delay: .5
        })
          .fromTo('.banner-btn', { y: 20, opacity: 0 }, {
            y: 0, opacity: 1, duration: .5
          }, '>-.4')
          .fromTo('.banner-img', { y: 20, opacity: 0 }, {
            y: 0, opacity: 1, duration: .5
          }, '>-.5');

        /* HomeBanner: parallax — latar naik, konten & lingkaran turun */
        var parallaxTl = gsap.timeline({
          ease: 'none',
          scrollTrigger: {
            trigger: banner,
            start: function () { return 'top ' + header.clientHeight; },
            scrub: true
          }
        });
        var position = (banner.offsetHeight - bannerBg.offsetHeight) * .4;

        parallaxTl.fromTo(bannerBg, { y: 0 }, { y: -position }, '<')
          .fromTo(bannerContent, { y: 0 }, { y: position }, '<')
          .fromTo('.banner-bg .circle', { y: 0 }, { y: position }, '<');
      }

      /* Banner halaman dalam. Halaman 404 punya banner tanpa breadcrumb, jadi
         setiap target diperiksa dulu supaya GSAP tidak mencari yang tidak ada. */
      var bannerSingle = document.querySelector('.banner-single');
      if (bannerSingle) {
        var singleIntro = gsap.timeline();
        var singleTitle = bannerSingle.querySelector('.banner-regular-title');
        if (singleTitle) {
          singleIntro.fromTo(singleTitle, { y: 20 }, { y: 0, opacity: 1, duration: .5 });
        }
        var crumbs = bannerSingle.querySelector('.breadcrumb');
        if (crumbs) {
          singleIntro.fromTo(crumbs, { y: 20 }, { y: 0, opacity: 1, duration: .5 },
            singleTitle ? '>-.3' : '<');
        }

        var singleTl = gsap.timeline({
          ease: 'none',
          scrollTrigger: {
            trigger: bannerSingle,
            start: function () { return 'top ' + header.clientHeight; },
            end: function () { return '+=' + bannerSingle.offsetHeight; },
            scrub: true
          }
        });

        singleTl.fromTo('.banner-single .circle', { y: 0 }, {
          y: bannerSingle.offsetHeight * .15
        }, '<');
      }
    }
  } else {
    revealAll();
  }

  /* ---------- Slider (konfigurasi sama dengan kit) ---------- */
  if (window.Swiper) {
    var pagination = function (name) {
      return document.querySelector('[data-pagination="' + name + '"]') || false;
    };

    var brands = document.querySelector('.brands-slider');
    if (brands) {
      new Swiper(brands, {
        loop: true,
        slidesPerView: 3,
        breakpoints: { 992: { slidesPerView: 5 } },
        spaceBetween: 20,
        autoplay: reduceMotion ? false : { delay: 3000, disableOnInteraction: false }
      });
    }

    var features = document.querySelector('.features-slider');
    if (features) {
      new Swiper(features, {
        slidesPerView: 1,
        pagination: {
          el: pagination('features'),
          type: 'bullets',
          clickable: true,
          dynamicBullets: true
        },
        breakpoints: {
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 }
        }
      });
    }

    var faq = document.querySelector('.faq-slider');
    if (faq) {
      new Swiper(faq, {
        autoHeight: true,
        pagination: {
          el: pagination('faq'),
          type: 'bullets',
          clickable: true,
          dynamicBullets: true
        }
        // Tanpa autoplay: jawaban FAQ panjang dan pembaca perlu waktu.
        // Kit aslinya memutar kutipan pendek; di sini slide pindah hanya oleh pembaca.
      });
    }
  }

  /* ---------- Tahun di footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();