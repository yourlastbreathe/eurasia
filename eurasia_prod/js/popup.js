// document.addEventListener("DOMContentLoaded", () => {
//   const openBtn = document.querySelector(".open-popup");
//   const popup = document.querySelector(".popup");

//   // 🔴 Ищем ВСЕ кнопки, открывающие окно выбора
//   const openChooseBtns = document.querySelectorAll(".open-choose-popup");
//   const choose = document.querySelector(".popup-choose");

//   const closeBtns = document.querySelectorAll(".popup__close");
//   const overlays = document.querySelectorAll(".popup__overlay");

//   function openPopup() {
//     if (popup) popup.classList.add("active");
//     document.body.classList.add("lock");
//   }

//   function closePopup() {
//     if (popup) popup.classList.remove("active");
//     document.body.classList.remove("lock");
//   }

//   function openChoosePopup() {
//     if (choose) choose.classList.add("active");
//     document.body.classList.add("lock");
//   }

//   function closeChoosePopup() {
//     if (choose) choose.classList.remove("active");
//     document.body.classList.remove("lock");
//   }

//   function closeAll() {
//     closePopup();
//     closeChoosePopup();
//   }

//   // 1. Одиночная кнопка (основное окно)
//   if (openBtn) openBtn.addEventListener("click", openPopup);

//   // 🔴 2. Цикл по ВСЕМ кнопкам открытия выбора
//   openChooseBtns.forEach(btn => {
//     btn.addEventListener("click", (e) => {
//       e.preventDefault();
//       openChoosePopup();
//     });
//   });

//   // 3. Кнопки закрытия
//   closeBtns.forEach(btn => {
//     btn.addEventListener("click", (e) => {
//       e.preventDefault();
//       e.stopPropagation();
//       closeAll();
//     });
//   });

//   // 4. Клик по оверлею
//   overlays.forEach(overlay => {
//     overlay.addEventListener("click", (e) => {
//       const parentPopup = e.target.closest(".popup, .popup-choose");
//       if (parentPopup) {
//         parentPopup.classList.remove("active");
//         document.body.classList.remove("lock");
//       }
//     });
//   });

//   // 5. Кнопка Esc
//   document.addEventListener("keydown", (e) => {
//     if (e.key === "Escape") {
//       closeAll();
//     }
//   });
// });
