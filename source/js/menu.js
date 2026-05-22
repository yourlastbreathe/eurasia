const burger = document.querySelector('.burger');
const nav = document.querySelector('.header__list');
const links = document.querySelectorAll('.header__item_link');

function openMenu() {
  burger.classList.add('active');
  nav.classList.add('active');
  document.body.classList.add('no-scroll');
}

function closeMenu() {
  burger.classList.remove('active');
  nav.classList.remove('active');
  document.body.classList.remove('no-scroll');
}

burger.addEventListener('click', () => {
  if (burger.classList.contains('active')) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Закрытие по клику на ссылку
links.forEach(link => {
  link.addEventListener('click', () => {
    closeMenu();
  });
});

// Закрытие по клику вне меню
document.addEventListener('click', (e) => {
  if (
    nav.classList.contains('active') &&
    !nav.contains(e.target) &&
    !burger.contains(e.target)
  ) {
    closeMenu();
  }
});

if (window.location.hash) {
  history.replaceState(null, null, window.location.pathname);
}
