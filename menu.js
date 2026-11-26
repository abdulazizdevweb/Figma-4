// Burger menyu + "Pages" dropdown (telefon / planshet / kichik laptop)
document.addEventListener("DOMContentLoaded", function () {
  var BREAKPOINT = 1280; // responsive.css dagi burger breakpoint bilan bir xil
  var box = document.querySelector(".header-conteiner");
  if (!box) return;

  
  // Burger tugmani avtomatik qo'shish (HTML'ga tegmasdan)
  var btn = document.createElement("button");
  btn.className = "burger";
  btn.type = "button";
  btn.setAttribute("aria-label", "Menu");
  btn.innerHTML = "<span></span><span></span><span></span>";
  var logo = box.querySelector(".logo");
  if (logo) logo.after(btn); else box.prepend(btn);

  btn.addEventListener("click", function () {
    box.classList.toggle("open");
  });


  // Pages dropdown: kichik ekranda bosilganda ochiladi
  var dd = box.querySelector(".has-dropdown > .nav-link");
  if (dd) {
    dd.addEventListener("click", function (e) {
      if (window.innerWidth <= BREAKPOINT) {
        e.preventDefault();
        dd.parentElement.classList.toggle("open");
      }
    });
  }


  // Ekran kattalashsa menyuni yopib qo'yish
  window.addEventListener("resize", function () {
    if (window.innerWidth > BREAKPOINT) {
      box.classList.remove("open");
      var h = box.querySelector(".has-dropdown");
      if (h) h.classList.remove("open");
    }
  });
});


