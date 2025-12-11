document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById(".menu-toggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
});

// JavaScript for mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Toggles the 'show' class on the navigation links container
            // The CSS handles the display/hide functionality based on this class
            navLinks.classList.toggle('show');
        });

        // Optional: Hide menu when a link is clicked (for better UX on mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
            });
        });
    }

    // Initialize AOS after the document content is loaded (AOS script is in HTML)
    // Note: AOS.init() is already called in your HTML, this is just a reminder.
});