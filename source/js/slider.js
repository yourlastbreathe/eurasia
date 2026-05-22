const track = document.querySelector('.classroom__track')
const slides = document.querySelectorAll('.classroom__slide')

const prev = document.querySelector('.classroom__btn--prev')
const next = document.querySelector('.classroom__btn--next')

let index = 0

function updateSlider() {

  track.style.transform = `translateX(-${index * 100}%)`

  prev.disabled = index === 0
  next.disabled = index === slides.length - 1
}

next.addEventListener('click', () => {
  if (index < slides.length - 1) {
    index++
    updateSlider()
  }
})

prev.addEventListener('click', () => {
  if (index > 0) {
    index--
    updateSlider()
  }
})
