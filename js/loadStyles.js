// loadStyles.js
fetch('components/stylesheets.html')
  .then(res => res.text())
  .then(html => {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    [...temp.querySelectorAll('link')].forEach(link => {
      document.head.appendChild(link);
    });
  });