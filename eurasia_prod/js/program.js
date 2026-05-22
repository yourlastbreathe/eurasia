// document.addEventListener("DOMContentLoaded", function () {
//   const buttons = document.querySelectorAll(".program__list button");
//   const contents = document.querySelectorAll(".program__content");

//   // Активный первый
//   buttons[0].classList.add("active");
//   contents[0].classList.add("active");

//   buttons.forEach(button => {
//     button.addEventListener("click", function () {
//       const program = this.dataset.program;

//       buttons.forEach(btn => btn.classList.remove("active"));
//       contents.forEach(content => content.classList.remove("active"));

//       this.classList.add("active");

//       const activeContent = document.querySelector(
//         `.program__content[data-program="${program}"]`
//       );

//       if (activeContent) {
//         activeContent.classList.add("active");
//       }
//     });
//   });
// });
