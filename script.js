document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navigationLinks = document.querySelectorAll(".nav-link");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navigationLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      const clickedInsideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

  }


  // PROJECT 3 CASE STUDY TOGGLE
  const saasCaseStudyToggle = document.getElementById("saasCaseStudyToggle");
  const saasCaseStudy = document.getElementById("saasCaseStudy");

  if (saasCaseStudyToggle && saasCaseStudy) {
    saasCaseStudyToggle.addEventListener("click", () => {
      const isExpanded = saasCaseStudyToggle.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;

      saasCaseStudyToggle.setAttribute("aria-expanded", String(nextState));
      saasCaseStudyToggle.textContent = nextState
        ? "Hide Full Case Study ↑"
        : "View Full Case Study ↓";
      saasCaseStudy.hidden = !nextState;

      if (nextState) {
        saasCaseStudy.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }


  // ACTIVE NAVIGATION LINK
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            const currentId = entry.target.id;

            navigationLinks.forEach((link) => {
              const isActive =
                link.getAttribute("href") === `#${currentId}`;

              link.classList.toggle("active", isActive);
            });
          }

        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });

  }


  // REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .about-card, .timeline-item"
  );

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach((element) => {
      element.classList.add("revealed");
    });

  }


  // AUTOMATIC FOOTER YEAR
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // CONTACT FORM
  const contactForm = document.getElementById("contactForm");
  const submitButton = document.getElementById("submitButton");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && submitButton && formStatus) {

    contactForm.addEventListener("submit", async (event) => {

      event.preventDefault();

      if (!contactForm.reportValidity()) {
        return;
      }

      const formEndpoint = contactForm.getAttribute("action");

      if (
        !formEndpoint ||
        formEndpoint.includes("YOUR_FORM_ID")
      ) {

        formStatus.textContent =
          "Contact form setup is incomplete. Please configure your Formspree form ID.";

        formStatus.className = "form-status error";
        return;

      }

      const originalButtonText = submitButton.innerHTML;

      submitButton.disabled = true;
      submitButton.innerHTML = "Sending...";
      formStatus.textContent = "";
      formStatus.className = "form-status";

      try {

        const formData = new FormData(contactForm);

        const response = await fetch(formEndpoint, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json"
          }
        });

        let result = {};

        try {
          result = await response.json();
        } catch {
          result = {};
        }

        if (response.ok) {

          formStatus.textContent =
            "Your message has been sent successfully. Thank you for contacting me!";

          formStatus.className = "form-status success";

          contactForm.reset();

        } else {

          const serverMessage =
            result.errors?.map((error) => error.message).join(" ") ||
            "Please try again later.";

          formStatus.textContent =
            `Unable to send your message. ${serverMessage}`;

          formStatus.className = "form-status error";

        }

      } catch (error) {

        formStatus.textContent =
          "A network error occurred. Please check your internet connection and try again.";

        formStatus.className = "form-status error";

      } finally {

        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;

      }

    });

  }

});
