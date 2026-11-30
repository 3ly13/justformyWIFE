const chapters = document.querySelectorAll(".chapter");
chapters.forEach((chapter) => {
  chapter.addEventListener("click", () => {
    const isOpen = chapter.getAttribute("aria-expanded") === "true";
    chapters.forEach((item) => item.setAttribute("aria-expanded", "false"));
    chapter.setAttribute("aria-expanded", String(!isOpen));
  });
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast() {
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}
document.getElementById("readBtn").addEventListener("click", showToast);

document.getElementById("finalReveal").addEventListener("click", (event) => {
  const message = document.getElementById("finalMessage");
  message.hidden = !message.hidden;
  event.currentTarget.innerHTML = message.hidden
    ? 'one more thing <span>↗</span>'
    : 'keep this close <span>♡</span>';
});
