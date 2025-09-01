// js/navbar.js
export async function loadNavbar() {
  const response = await fetch('/components/navbar.html');
  const html = await response.text();
  const navbarContainer = document.getElementById('defaultNavbar');
  navbarContainer.innerHTML = html;
}
