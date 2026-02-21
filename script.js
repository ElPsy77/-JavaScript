const modal = document.getElementById("modal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

function openModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("show")) {
    closeModal();
  }
});

const slides = Array.from(document.querySelectorAll(".slide"));
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
let currentSlideIndex = 0;

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("is-active"));
  slides[index].classList.add("is-active");
}

function nextSlide() {
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  showSlide(currentSlideIndex);
}

function prevSlide() {
  currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
  showSlide(currentSlideIndex);
}

nextSlideBtn.addEventListener("click", nextSlide);
prevSlideBtn.addEventListener("click", prevSlide);

setInterval(nextSlide, 4500);

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskError = document.getElementById("taskError");
const taskList = document.getElementById("taskList");

function createTaskItem(taskText) {
  const item = document.createElement("li");
  item.className = "task-item";

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = taskText;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const doneBtn = document.createElement("button");
  doneBtn.type = "button";
  doneBtn.className = "btn";
  doneBtn.textContent = "Готово";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn";
  deleteBtn.textContent = "Удалить";

  doneBtn.addEventListener("click", () => {
    text.classList.toggle("done");
  });

  deleteBtn.addEventListener("click", () => {
    item.remove();
  });

  actions.append(doneBtn, deleteBtn);
  item.append(text, actions);
  return item;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = taskInput.value.trim();

  if (value.length < 3) {
    taskError.textContent = "Введите минимум 3 символа для задачи.";
    return;
  }

  taskError.textContent = "";
  taskList.append(createTaskItem(value));
  taskInput.value = "";
});

const signupForm = document.getElementById("signupForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const formSuccess = document.getElementById("formSuccess");

function validateName() {
  const value = nameInput.value.trim();
  if (value.length < 2) {
    nameError.textContent = "Имя должно содержать минимум 2 символа.";
    return false;
  }
  nameError.textContent = "";
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(value)) {
    emailError.textContent = "Введите корректный email адрес.";
    return false;
  }
  emailError.textContent = "";
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length < 8) {
    passwordError.textContent = "Пароль должен быть не менее 8 символов.";
    return false;
  }
  passwordError.textContent = "";
  return true;
}

function validateConfirmPassword() {
  if (confirmPasswordInput.value !== passwordInput.value) {
    confirmPasswordError.textContent = "Пароли не совпадают.";
    return false;
  }
  confirmPasswordError.textContent = "";
  return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", () => {
  validatePassword();
  validateConfirmPassword();
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid =
    validateName() &&
    validateEmail() &&
    validatePassword() &&
    validateConfirmPassword();

  if (!isValid) {
    formSuccess.textContent = "";
    return;
  }

  formSuccess.textContent = "Регистрация прошла успешно!";
  signupForm.reset();
});
