document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active-card");
        } else {
          entry.target.classList.remove("active-card");
        }
      });
    },
    {
      // Focuses a narrow band across the middle of the screen (-32% top, -32% bottom)
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0.1
    }
  );

  cards.forEach((card) => observer.observe(card));
});
