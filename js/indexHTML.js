// indexHTML.js
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const maxZoom = 1.2;
  const zoomFactor = Math.min(1 + scrollY * 0.001, maxZoom);

  document.querySelector('.background-image').style.transform = `scale(${zoomFactor})`;
});
