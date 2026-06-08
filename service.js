document.addEventListener("DOMContentLoaded", () => {

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");
  const themeBtn = document.getElementById("themeBtn");
  const rtlBtn = document.getElementById("rtlBtn");

  /* HAMBURGER */
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  /* DROPDOWN MOBILE */
  document.querySelectorAll(".dropdown > a").forEach(item => {
    item.addEventListener("click", function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle("active");
      }
    });
  });

  /* DARK MODE */
  themeBtn.onclick = () => {
    document.body.classList.toggle("dark");

    themeBtn.innerHTML = document.body.classList.contains("dark")
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';
  };

  /* RTL */
  rtlBtn.onclick = () => {
    const html = document.documentElement;

    if (html.getAttribute("dir") === "ltr") {
      html.setAttribute("dir", "rtl");
      rtlBtn.textContent = "LTR";
    } else {
      html.setAttribute("dir", "ltr");
      rtlBtn.textContent = "RTL";
    }
  };

});
const loginBtn = document.getElementById("loginBtn");
const mobileLoginBtn = document.getElementById("mobileLoginBtn");

if(loginBtn){
  loginBtn.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}

if(mobileLoginBtn){
  mobileLoginBtn.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}