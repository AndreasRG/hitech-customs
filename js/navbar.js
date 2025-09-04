// js/navbar.js
export async function loadNavbar() {
  const container = document.getElementById('defaultNavbar');
  if (!container) {
    console.warn('defaultNavbar not found in DOM');
    return;
  }

  try {
    const response = await fetch('/components/navbar.html');
    if (!response.ok) {
      throw new Error(`Failed to load navbar: ${response.status}`);
    }

    const html = await response.text();
    container.innerHTML = html;


    window.addEventListener('scroll', () => {
  const navbar = document.getElementById('defaultNavbar');
  if (!navbar) return;

  if (window.scrollY > 10) {
    navbar.classList.add('visible');
  } else {
    navbar.classList.remove('visible');
  }
});

    // Navigation listeners
    const navMap = {
      homeButtonNav: '/index.html',
      websitesButtonNav: '/websites.html',
      applicationsButtonNav: '/applications.html',
      pcBuildsButtonNav: '/pc-builds.html',
    };

    Object.entries(navMap).forEach(([id, url]) => {
      document.getElementById(id)?.addEventListener('click', () => {
        window.location.href = url;
      });
    });

    // 🔄 Toggle dropdown visibility with fade
    const navDropDownButton = document.getElementById('navDropDownButton');
    if (navDropDownButton) {
      navDropDownButton.addEventListener('click', () => {
        const targets = container.querySelectorAll('.navDropdown-toggle');
        targets.forEach(el => {
          el.classList.toggle('shown');
        });
      });
    } else {
      console.warn('navDropDownButton not found in injected navbar');
    }

  } catch (error) {
    console.error('Error loading navbar:', error);
  }
}