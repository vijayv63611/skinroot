
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
const navActions = document.querySelector(".nav-actions");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  navActions.classList.toggle("active");
});

const themeBtn = document.getElementById('themeBtn');
const rtlBtn = document.getElementById('rtlBtn');

/* DARK LIGHT MODE */

themeBtn.onclick = () => {

  document.body.classList.toggle('dark');

  if(document.body.classList.contains('dark')){
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
  else{
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
}

/* RTL LTR SWITCH */

rtlBtn.onclick = () => {

  const html = document.documentElement;

  if(html.getAttribute('dir') === 'ltr'){

    html.setAttribute('dir','rtl');
    rtlBtn.innerHTML = 'LTR';

  }else{

    html.setAttribute('dir','ltr');
    rtlBtn.innerHTML = 'RTL';
  }
}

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