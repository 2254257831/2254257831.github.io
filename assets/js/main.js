function copyBibtex() {
  const node = document.getElementById("bibtex-code");
  if (!node) return;
  navigator.clipboard.writeText(node.textContent.trim()).then(() => {
    const button = document.getElementById("copy-bibtex");
    if (!button) return;
    const oldText = button.textContent;
    button.textContent = "Copied";
    setTimeout(() => {
      button.textContent = oldText;
    }, 1400);
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", () => {
  const button = document.querySelector(".scroll-top");
  if (!button) return;
  button.classList.toggle("is-visible", window.scrollY > 520);
});
