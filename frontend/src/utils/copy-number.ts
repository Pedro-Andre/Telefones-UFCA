export const copyNumber = () => {
  document.querySelectorAll<HTMLButtonElement>(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const phone = String(btn.dataset.phone);
      navigator.clipboard.writeText(phone);

      btn.textContent = "Copiado!";
      setTimeout(() => (btn.textContent = "Copiar número"), 1500);
    });
  });
};
