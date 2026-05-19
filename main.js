// ── CART ──
let cartCount = 0;

function addToCart(name) {
  cartCount++;
  document.getElementById('cartBtn').textContent = `Keranjang (${cartCount})`;
  showToast(`${name} ditambahkan!`);
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

// ── MOBILE MENU ──
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileOverlay');
  const btn = document.getElementById('hamburger');
  const isOpen = menu.classList.contains('open');
  if (isOpen) {
    menu.classList.remove('open');
    overlay.classList.remove('show');
    btn.classList.remove('open');
  } else {
    menu.classList.add('open');
    overlay.classList.add('show');
    btn.classList.add('open');
  }
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('show');
  document.getElementById('hamburger').classList.remove('open');
}

// ── SCROLL ENTRANCE ANIMATION ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .testi-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, background 0.2s';
  observer.observe(el);
});
