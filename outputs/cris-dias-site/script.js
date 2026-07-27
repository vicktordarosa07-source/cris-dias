const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");
const whatsappLink = document.getElementById("whatsappLink");
const phoneLink = document.getElementById("phoneLink");

const phone = "5511999999999";
const message = encodeURIComponent("Ola! Vim pelo site da Cris Dias e quero agendar um horario.");

whatsappLink.href = `https://wa.me/${phone}?text=${message}`;
phoneLink.href = `tel:+${phone}`;

menuButton?.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

menu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
