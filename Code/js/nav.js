/* ===========================
   NAVIGATION SCRIPT
   Handles hamburger toggle and
   active link highlighting
   =========================== */

(function () {
  'use strict';

  /* Toggle the mobile nav menu when the hamburger is clicked */
  function setupHamburger() {
    var hamburger = document.querySelector('.hamburger');
    var nav = document.querySelector('nav');

    if (!hamburger || !nav) {
      return;
    }

    hamburger.addEventListener('click', function () {
      nav.classList.toggle('open');
    });

    /* Close menu when a nav link is clicked (mobile UX) */
    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        nav.classList.remove('open');
      });
    }
  }

  /* Highlight the nav link for the current page */
  function highlightActiveLink() {
    var path = window.location.pathname.split('/').pop();
    if (!path) {
      path = 'index.html';
    }

    var links = document.querySelectorAll('nav a');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href');
      var currentLocation = path + window.location.hash;

      if (href === currentLocation || (!window.location.hash && href === path)) {
        links[i].classList.add('active');
      } else {
        links[i].classList.remove('active');
      }
    }
  }

  /* Run setup once the DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setupHamburger();
      highlightActiveLink();
      window.addEventListener('hashchange', highlightActiveLink);
    });
  } else {
    setupHamburger();
    highlightActiveLink();
    window.addEventListener('hashchange', highlightActiveLink);
  }
})();
