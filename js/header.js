// js/header.js
export async function loadHeader() {
  const container = document.getElementById('defaultHeader');
  if (!container) {
    console.warn('defaultHeader not found in DOM');
    return;
  }

  try {
    const response = await fetch('/components/header.html');
    if (!response.ok) {
      throw new Error(`Failed to load header: ${response.status}`);
    }

    const html = await response.text();
    container.innerHTML = html;

    // Navigation listeners
    const navMap = {
      homeButtonHeader: '/index.html',
      websitesButtonHeader: '/websites.html',
      applicationsButtonHeader: '/applications.html',
      pcBuildsButtonHeader: '/pc-builds.html',
    };

    Object.entries(navMap).forEach(([id, url]) => {
      document.getElementById(id)?.addEventListener('click', () => {
        window.location.href = url;
      });
    });

    // 🔄 Toggle dropdown visibility with fade
    const dropDownButton = document.getElementById('dropDownButton');
    if (dropDownButton) {
      dropDownButton.addEventListener('click', () => {
        const targets = container.querySelectorAll('.dropdown-toggle');
        targets.forEach(el => {
          el.classList.toggle('shown');
        });
      });
    } else {
      console.warn('dropDownButton not found in injected header');
    }

  } catch (error) {
    console.error('Error loading header:', error);
  }
}


