'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// show one page and highlight its nav link
const showPage = function (pageName) {

  let found = false;

  for (let i = 0; i < pages.length; i++) {
    const isTarget = pages[i].dataset.page === pageName;
    pages[i].classList.toggle("active", isTarget);
    if (isTarget) found = true;
  }

  if (!found) return false;

  for (let i = 0; i < navigationLinks.length; i++) {
    const isTarget = navigationLinks[i].textContent.trim().toLowerCase() === pageName;
    navigationLinks[i].classList.toggle("active", isTarget);
  }

  return true;

}

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    const pageName = this.textContent.trim().toLowerCase();

    if (showPage(pageName)) {
      history.replaceState(null, "", "#" + pageName);
      window.scrollTo(0, 0);
    }

    // collapse the sidebar drawer after navigating on small screens
    if (sidebar.classList.contains("active")) sidebar.classList.remove("active");

  });
}



// open the page named in the URL hash, so links can point at a section
const hashPage = window.location.hash.slice(1).toLowerCase();

if (hashPage) {
  showPage(hashPage);
  window.addEventListener("load", function () { window.scrollTo(0, 0); });
}

window.addEventListener("hashchange", function () {
  showPage(window.location.hash.slice(1).toLowerCase());
});
