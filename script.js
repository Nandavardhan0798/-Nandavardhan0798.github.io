document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("open");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("open");
      });
    });
  }

  // 2. Highlight active section in navbar on scroll
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const correspondingLink = document.querySelector(`.primary-nav a[href="#${id}"]`);

      if (correspondingLink) {
        if (scrollPos >= top && scrollPos < top + height) {
          correspondingLink.classList.add("active");
        } else {
          correspondingLink.classList.remove("active");
        }
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 3. Subtle section reveal on scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  // 4. One-click copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "nandavardhan48@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "Email address copied to clipboard.";
        setTimeout(() => {
          copyFeedback.textContent = "";
        }, 3000);
      } catch {
        copyFeedback.textContent = "Email: nandavardhan48@gmail.com";
      }
    });
  }

  // 5. Netlify Forms AJAX submission with fallback to mailto:
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitFormBtn = document.getElementById("submitFormBtn");

  if (contactForm && formStatus && submitFormBtn) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("messageBody").value.trim();

      formStatus.classList.remove("success", "error");

      if (!name || !email || !message) {
        formStatus.classList.add("error");
        formStatus.textContent = "Please fill in your name, email address, and message.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.classList.add("error");
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      submitFormBtn.disabled = true;
      submitFormBtn.textContent = "Sending...";
      formStatus.textContent = "Submitting your message...";

      const formData = new FormData(contactForm);
      const encodedBody = new URLSearchParams(formData).toString();

      try {
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encodedBody
        });

        if (response.ok) {
          formStatus.classList.add("success");
          formStatus.textContent = "Thank you! Your message has been sent successfully.";
          contactForm.reset();
        } else {
          throw new Error("Form submission returned a non-OK status.");
        }
      } catch {
        const subject = encodeURIComponent(`Data Analyst Inquiry from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        formStatus.classList.add("error");
        formStatus.textContent =
          "Direct form delivery requires Netlify hosting. Opening your default email app instead...";
        window.location.href = `mailto:nandavardhan48@gmail.com?subject=${subject}&body=${body}`;
      } finally {
        submitFormBtn.disabled = false;
        submitFormBtn.textContent = "Send Message";
      }
    });
  }

  // 6. Dynamic footer year
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});