// script.js - minimal JS for responsive nav

function toggleMenu() {
  const nav = document.getElementById('nav-links');
  if (nav.style.display === 'block') {
    nav.style.display = 'none';
  } else {
    nav.style.display = 'block';
  }
}
