
/* =========================================
   ENTRANCE EXAM PREPARATION SYSTEM
   WEBSITE NAVIGATION SCRIPT
   File: js/navigation.js
========================================= */

// 1. Get current page name
const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase();

// 2. Check navigation links
function checkNavigationLinks() {

    const links = document.querySelectorAll("a");

    links.forEach(function(link) {

        const href = link.getAttribute("href");

        if (!href || href === "#") {
            return;
        }

        if (
            href.startsWith("http://") ||
            href.startsWith("https://") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            href.startsWith("javascript:")
        ) {
            return;
        }

        const linkURL = new URL(href, window.location.href);

        const linkPage = linkURL.pathname
            .split("/")
            .pop()
            .toLowerCase();

        if (linkPage === currentPage) {
            link.classList.add("active-page");
            link.setAttribute("aria-current", "page");
        }

    });
}

// 3. Run navigation checking
document.addEventListener("DOMContentLoaded", function() {

    checkNavigationLinks();

    console.log("Navigation checking completed.");

});
