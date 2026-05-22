// document.addEventListener("DOMContentLoaded", () => {
//   const switchButtons = document.querySelectorAll(".program__switch_button");
//   const categories = document.querySelectorAll(".program__category");

//   if (!switchButtons.length || !categories.length) {
//     console.log("Элементы не найдены");
//     return;
//   }

//   // активируем children по умолчанию
//   switchButtons[0].classList.add("active");
//   categories[0].classList.add("active--category");

//   switchButtons.forEach(button => {
//     button.addEventListener("click", () => {
//       const program = button.dataset.program;

//       switchButtons.forEach(btn => btn.classList.remove("active"));
//       categories.forEach(cat => cat.classList.remove("active--category"));

//       button.classList.add("active");

//       const activeCategory = document.querySelector(
//         `.program__category[data-program="${program}"]`
//       );

//       if (activeCategory) {
//         activeCategory.classList.add("active--category");
//       }
//     });
//   });
// });

document.addEventListener("DOMContentLoaded", () => {

  const switchButtons = document.querySelectorAll(".program__switch_button");
  const categories = document.querySelectorAll(".program__category");

  if (!switchButtons.length || !categories.length) return;

  // стартовое состояние
  activateCategory(switchButtons[0]);

  switchButtons.forEach(button => {
    button.addEventListener("click", () => {
      activateCategory(button);
    });
  });

  function activateCategory(button) {
    const program = button.dataset.program;

    // сброс категорий
    switchButtons.forEach(btn => btn.classList.remove("active"));
    categories.forEach(cat => cat.classList.remove("active--category"));

    // активируем кнопку категории
    button.classList.add("active");

    const activeCategory = document.querySelector(
      `.program__category[data-program="${program}"]`
    );

    if (!activeCategory) return;

    // активируем категорию
    activeCategory.classList.add("active--category");

    // активируем первый внутренний элемент
    activateFirstInner(activeCategory);
  }

  function activateFirstInner(category) {
    const innerButtons = category.querySelectorAll(".program__button");
    const articles = category.querySelectorAll(".program__content");

    // сброс внутренних active
    innerButtons.forEach(btn => btn.classList.remove("active"));
    articles.forEach(article => article.classList.remove("active"));

    // первая кнопка + первая статья
    if (innerButtons[0]) innerButtons[0].classList.add("active");
    if (articles[0]) articles[0].classList.add("active");

    // переключение внутренних табов
    innerButtons.forEach(button => {
      button.addEventListener("click", () => {
        const program = button.dataset.program;

        innerButtons.forEach(btn => btn.classList.remove("active"));
        articles.forEach(article => article.classList.remove("active"));

        button.classList.add("active");

        category
          .querySelector(`.program__content[data-program="${program}"]`)
          ?.classList.add("active");
      });
    });
  }

});
