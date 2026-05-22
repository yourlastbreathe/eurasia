document.addEventListener("click", function (e) {

  const title = e.target.closest(".program__titles_title");
  if (!title) return;

  const program = title.dataset.program;
  const article = title.closest(".program__content");

  if (!article) return;

  const description = article.querySelector(
    `.program__titles_description[data-program="${program}"]`
  );

  if (!description) return;

  description.classList.toggle("active");
});
