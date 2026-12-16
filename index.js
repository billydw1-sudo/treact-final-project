document.querySelectorAll(".faq__question").forEach((question) => {
  question.onclick = function () {
    const item = this.parentElement;
    item.classList.toggle("active");

    this.setAttribute("aria-expanded", item.classList.contains("active"));
  };
});
const menuBtn = document.querySelector(".menu__btn");

const navLinks = document.querySelector(".nav__links");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("active");

  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");

  menuBtn.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});
const testimonial = document.querySelector(".testimonial");

const testimonialButtons = document.querySelectorAll(".testimonial__btn");

let currentTestimonial = 0;
const firstReview = {
  name: "Charlotte Hale",
  role: "Director, Delos Inc.",
  image: testimonial.querySelector("img").getAttribute("src"),
  title: testimonial.querySelector("h3").textContent,
  review: testimonial.querySelector("p").textContent,
};
const secondReview = {
  name: "James Smith",
  role: "CEO, Example Inc.",
  image: "assets/testimonial-2.jpg",
  title: "Excellent Templates",
  review: "The templates are easy to use and customize.",
};

const reviews = [firstReview, secondReview];
function showTestimonial() {
  const data = reviews[currentTestimonial];

  testimonial.querySelector("h3").textContent = data.title;

  testimonial.querySelector("p").textContent = data.review;

  testimonial.querySelector("img").src = data.image;

  testimonial.querySelector("img").alt = data.name;

  testimonial.querySelector(".author__info h3").textContent = data.name;

  testimonial.querySelector(".author__info p").textContent = data.role;
}
testimonialButtons[0].addEventListener("click", () => {
  currentTestimonial =
    (currentTestimonial - 1 + reviews.length) % reviews.length;

  showTestimonial();
});

testimonialButtons[1].addEventListener("click", () => {
  currentTestimonial = (currentTestimonial + 1) % reviews.length;

  showTestimonial();
});
