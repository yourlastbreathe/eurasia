const slider = document.querySelector('.classroom__wrapper')

let startX = 0
let endX = 0

slider.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX
})

slider.addEventListener('touchmove', e => {
  endX = e.touches[0].clientX
})

slider.addEventListener('touchend', () => {

  const diff = startX - endX

  if (Math.abs(diff) < 50) return

  if (diff > 0 && index < slides.length - 1) {
    index++
  }

  if (diff < 0 && index > 0) {
    index--
  }

  updateSlider()
})
