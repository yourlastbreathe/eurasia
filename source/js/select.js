const trigger = document.getElementById('selectTrigger');
const dropdown = document.getElementById('selectDropdown');
const options = document.querySelectorAll('.select-option');
const arrow = document.querySelector('.arrow');

trigger.addEventListener('click', () => {
  dropdown.classList.toggle('active');
  arrow.classList.toggle('active');
});

options.forEach(option => {
  option.addEventListener('click', () => {
    trigger.childNodes[0].nodeValue = option.textContent;
    dropdown.classList.remove('active');
  });
});

// Закрытие по клику вне
document.addEventListener('click', (e) => {
  if (!e.target.closest('.custom-select')) {
    dropdown.classList.remove('active');
  }
});
