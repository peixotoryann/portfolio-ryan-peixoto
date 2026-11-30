// Interações do portfólio: tema, menu móvel, navegação ativa e formulário simulado.
(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#nav");
  const form = document.querySelector("#contact-form");
  const feedback = document.querySelector("#feedback");
  const dialog = document.querySelector("#success");

  // Restaura a preferência salva; na primeira visita, considera o tema do sistema.
  const savedTheme = localStorage.getItem("portfolio-theme");
  setTheme(savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  themeButton.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });

  function setTheme(theme) {
    root.dataset.theme = theme;
    themeButton.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  }

  // Controla o menu compacto em dispositivos móveis e fecha após selecionar uma seção.
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    navigation.classList.toggle("open", open);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  }));

  // Mantém o item de navegação em sincronia com a seção visível.
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigation.querySelectorAll("a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  }), { rootMargin: "-30% 0px -60% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));

  // Valida os campos e simula o envio acadêmico sem transmitir os dados preenchidos.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.classList.remove("good");
    if (!form.reportValidity()) return;
    const email = form.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = "Confira o formato do e-mail e tente novamente.";
      form.elements.email.focus();
      return;
    }
    form.reset();
    feedback.textContent = "Validação concluída. Envio demonstrativo.";
    feedback.classList.add("good");
    dialog.showModal();
  });
  document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
})();

