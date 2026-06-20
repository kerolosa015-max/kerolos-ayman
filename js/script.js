// Fade Animation

const fadeElements = document.querySelectorAll(
".product-card,.catalog-card,.team-card,.value-box,.stat-box,.faq-item"
);

const observer = new IntersectionObserver((entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

});

fadeElements.forEach((el) => {

el.classList.add("fade-up");

observer.observe(el);

});

// Navbar Shadow

window.addEventListener("scroll", () => {

const navbar = document.querySelector(".navbar");

if (!navbar) return;

if (window.scrollY > 50) {

navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";

} else {

navbar.style.boxShadow = "none";

}

});

// Active Navigation Link

const links = document.querySelectorAll("nav a");

links.forEach(link => {

if(link.href === window.location.href){

link.classList.add("active");

}

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function (e) {

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior: "smooth"
});

});

});

console.log("Vintage Camera Website Loaded");





const form = document.getElementById("contactForm");
const popup = document.getElementById("popup");

if (form) {
  form.addEventListener("submit", function () {

    setTimeout(() => {
      popup.style.display = "flex";
      form.reset();
    }, 1200);

  });
}


function openPopup(image,title,description){

document.getElementById("popupImage").src=image;

document.getElementById("popupTitle").innerText=title;

document.getElementById("popupDescription").innerText=description;

document.getElementById("cameraPopup").style.display="block";

}

function closePopup(){

document.getElementById("cameraPopup").style.display="none";

}





