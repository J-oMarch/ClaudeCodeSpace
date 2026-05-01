document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("感谢你的留言！这是一个演示页面，消息并未实际发送。");
  e.target.reset();
});

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { threshold: 0.3 }
);

sections.forEach((section) => observer.observe(section));
