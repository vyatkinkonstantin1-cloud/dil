const textBtn1 = document.querySelector("#textBtn1");
const textBtn2 = document.querySelector("#textBtn2");
const photoBtn = document.querySelector("#forgivenessBtn");
const closeGalleryBtn = document.querySelector("#closeGalleryBtn");

const text1 = document.querySelector("#text1");
const text2 = document.querySelector("#text2");
const gallery = document.querySelector("#gallery");

// Функция закрытия всего лишнего при открытии нового блока
function closeAllExcept(activeItem) {
  if (activeItem !== "text1") {
    text1.classList.remove("show");
    textBtn1.textContent = "Параметры моей Ариши";
  }
  if (activeItem !== "text2") {
    text2.classList.remove("show");
    textBtn2.textContent = "ВАЖНО";
  }
  if (activeItem !== "gallery") {
    gallery.classList.remove("show");
    closeGalleryBtn.classList.remove("show");
    photoBtn.textContent = "Посмотреть фото";
  }
}

// Первая кнопка: Параметры моей Ариши
textBtn1.addEventListener("click", () => {
  closeAllExcept("text1");
  const isOpened = text1.classList.toggle("show");
  textBtn1.textContent = isOpened ? "Свернуть ↑" : "Параметры моей Ариши";
});

// Вторая кнопка: ВАЖНО
textBtn2.addEventListener("click", () => {
  closeAllExcept("text2");
  const isOpened = text2.classList.toggle("show");
  textBtn2.textContent = isOpened ? "Свернуть ↑" : "ВАЖНО";
});

// Третья кнопка: Посмотреть фото
function toggleGallery() {
  closeAllExcept("gallery");
  const isOpened = gallery.classList.toggle("show");
  closeGalleryBtn.classList.toggle("show", isOpened);

  if (isOpened) {
    photoBtn.textContent = "Свернуть фото ↑";
    gallery.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    photoBtn.textContent = "Посмотреть фото";
    photoBtn.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

photoBtn.addEventListener("click", toggleGallery);
closeGalleryBtn.addEventListener("click", toggleGallery);
