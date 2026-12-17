document.addEventListener("DOMContentLoaded", () => {
  // 1. MENU BURGER RESPONSIVE (toutes les pages)
  const burgerBtn = document.getElementById("burger-btn");
  const navLinks = document.getElementById("nav-links");

  if (burgerBtn && navLinks) {
    burgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("active");
      burgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !burgerBtn.contains(e.target)) {
        navLinks.classList.remove("active");
        burgerBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. MODE SOMBRE / CLAIR AVEC LOCALSTORAGE (toutes les pages)
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "Mode Clair" : "Mode Sombre";
    }
  }

  // Appliquer le thème sauvegardé au chargement
  const savedTheme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
      localStorage.setItem("theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  // 3. FILTRE DES CARTES PROJETS (page galerie.html)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");

        galleryItems.forEach((item) => {
          if (category === "all" || item.getAttribute("data-category") === category) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      });
    });
  }

  // 4. VALIDATION DU FORMULAIRE DE CONTACT (page contact.html)
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nom = document.getElementById("nom").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      const errorNom = document.getElementById("error-nom");
      const errorEmail = document.getElementById("error-email");
      const errorMessage = document.getElementById("error-message");
      const successMsg = document.getElementById("form-success");

      errorNom.textContent = "";
      errorEmail.textContent = "";
      errorMessage.textContent = "";
      successMsg.textContent = "";

      let isValid = true;

      if (nom.length < 3) {
        errorNom.textContent = "Le nom doit contenir au moins 3 caractères.";
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errorEmail.textContent = "Veuillez entrer une adresse email valide.";
        isValid = false;
      }

      if (message.length < 10) {
        errorMessage.textContent = "Le message doit contenir au moins 10 caractères.";
        isValid = false;
      }

      if (isValid) {
        successMsg.textContent = "Merci ! Votre message a bien été envoyé au Club Robotique.";
        contactForm.reset();
      }
    });
  }
});


/* page galerie */

galleryItems.forEach((item) => {
  if (category === "all" || item.getAttribute("data-category") === category) {
    item.style.display = "flex";
  } else {
    item.style.display = "none";
  }
});

/* Page inscription */

const contactForm = document.getElementById("contact-form");
const successMsg = document.getElementById("form-success");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nomInput = document.getElementById("nom");
    const nom = nomInput ? nomInput.value.trim() : "";
    const sujetSelect = document.getElementById("sujet");
    const sujetLabel =
      sujetSelect && sujetSelect.selectedIndex >= 0
        ? sujetSelect.options[sujetSelect.selectedIndex].text
        : "";

    const isValid = nom.length >= 2; // badelha 7asb validation mta3ek

    if (isValid && successMsg) {
      successMsg.textContent = sujetLabel
        ? `Merci ${nom} ! Votre demande (${sujetLabel}) a bien été enregistrée pour le Club Robotique.`
        : `Merci ${nom} ! Votre message a bien été envoyé au Club Robotique.`;
      contactForm.reset();
    }
  });
}

/* page contact */
const contactFormEl = document.getElementById("contact-form");

if (contactFormEl) {
  contactFormEl.addEventListener("submit", function (e) {
    e.preventDefault();

    const nomInput = document.getElementById("nom");
    const nom = nomInput ? nomInput.value.trim() : "";
    const sujetSelect = document.getElementById("sujet");
    const sujetLabel =
      sujetSelect && sujetSelect.selectedIndex >= 0
        ? sujetSelect.options[sujetSelect.selectedIndex].text
        : "";
    const successEl = document.getElementById("form-success");

    const isValid = nom.length >= 2;

    if (isValid) {
      if (successEl) {
        successEl.textContent = sujetLabel
          ? `Merci ${nom} ! Votre demande (${sujetLabel}) a bien été enregistrée pour le Club Robotique.`
          : "Merci ! Votre message a bien été envoyé au Club Robotique.";
      }
      contactFormEl.reset();
    }
  });
}