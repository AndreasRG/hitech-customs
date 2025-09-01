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

    // Attach listeners after header is injected
    const navMap = {
      homeButtonHeader: '/index.html',
      example1ButtonHeader: '/default.html',
      example2ButtonHeader: '/default.html',
      example3ButtonHeader: '/default.html',
    };

    Object.entries(navMap).forEach(([id, url]) => {
      document.getElementById(id)?.addEventListener('click', () => {
        window.location.href = url;
      });
    });

  } catch (error) {
    console.error('Error loading header:', error);
  }
}


