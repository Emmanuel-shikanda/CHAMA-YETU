/* ==========================================================
   CHAMA-YETU SIDEBAR MENU (opens and closes the sidebar)

   How it works:
   - When the menu is open, we add the word "sidebar-open" to the <body>.
   - sidebar.css sees that word and slides the sidebar onto the screen.
   - When the menu is closed, we remove the word and the sidebar slides away.

   Buttons it listens for (anywhere on the page):
     .menu-button   the hamburger button in the navbar (opens / closes)
     .menu-close    the X button inside the sidebar (closes)
     .menu-overlay  the dark area behind the sidebar (closes)
   ========================================================== */

(function () {

  // Screens this wide or smaller use the sliding menu (must match sidebar.css)
  var SMALL_SCREEN = 1024;

  function openMenu() {
    document.body.classList.add('sidebar-open');
  }

  function closeMenu() {
    document.body.classList.remove('sidebar-open');
  }

  function toggleMenu() {
    if (document.body.classList.contains('sidebar-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Listen for every click on the page, then check what was clicked
  document.addEventListener('click', function (event) {
    var clicked = event.target;

    // Hamburger button: open or close the menu
    if (clicked.closest('.menu-button')) {
      event.preventDefault();
      toggleMenu();
      return;
    }

    // X button, dark area, or a menu link: close the menu
    if (
      clicked.closest('.menu-close') ||
      clicked.closest('.menu-overlay') ||
      clicked.closest('.sidebar .nav-link')
    ) {
      closeMenu();
    }
  });

  // Pressing the Escape key closes the menu
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  // If the window becomes big again (for example rotating a tablet), close the menu
  window.addEventListener('resize', function () {
    if (window.innerWidth > SMALL_SCREEN) {
      closeMenu();
    }
  });

})();