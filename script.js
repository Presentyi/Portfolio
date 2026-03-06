document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const form = document.querySelector(".contact-form");
  const successEl = document.querySelector(".form-success");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 768 && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          navToggle.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  if (form && successEl) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const values = Object.fromEntries(formData.entries());

      let isValid = true;
      const validators = {
        name: (val) => val.trim().length >= 2,
        email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        subject: (val) => val.trim().length >= 2,
        message: (val) => val.trim().length >= 10,
      };

      Object.entries(validators).forEach(([field, validate]) => {
        const value = values[field] ?? "";
        const errorEl = form.querySelector(`.field-error[data-for="${field}"]`);
        const inputEl = form.querySelector(`[name="${field}"]`);

        if (!validate(String(value))) {
          isValid = false;
          if (errorEl) {
            errorEl.textContent = getErrorMessage(field);
          }
          if (inputEl) {
            inputEl.classList.add("is-error");
          }
        } else {
          if (errorEl) {
            errorEl.textContent = "";
          }
          if (inputEl) {
            inputEl.classList.remove("is-error");
          }
        }
      });

      if (!isValid) {
        successEl.textContent = "";
        return;
      }

      form.reset();
      successEl.textContent = "메시지가 정상적으로 전송되었다고 가정할게요 🙂";

      setTimeout(() => {
        successEl.textContent = "";
      }, 4000);
    });
  }
});

function getErrorMessage(field) {
  switch (field) {
    case "name":
      return "이름을 두 글자 이상 입력해 주세요.";
    case "email":
      return "올바른 이메일 주소를 입력해 주세요.";
    case "subject":
      return "제목을 두 글자 이상 입력해 주세요.";
    case "message":
      return "메시지를 10자 이상 입력해 주세요.";
    default:
      return "필수 항목입니다.";
  }
}
