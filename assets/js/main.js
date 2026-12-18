/**
 * Portfolio Main Scripts
 * Built atop BootstrapMade Personal template structure (Bootstrap v5.3.3)
 */

(function () {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector("body");
    const selectHeader = document.querySelector("#header");
    if (!selectHeader) return;
    if (
      !selectHeader.classList.contains("scroll-up-sticky") &&
      !selectHeader.classList.contains("sticky-top") &&
      !selectHeader.classList.contains("fixed-top")
    ) {
      return;
    }
    window.scrollY > 40
      ? selectBody.classList.add("scrolled")
      : selectBody.classList.remove("scrolled");
  }

  document.addEventListener("scroll", toggleScrolled, { passive: true });
  window.addEventListener("load", toggleScrolled);

  /**
   * Mobile nav toggle (click + keyboard support)
   */
  const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");

  function mobileNavToogle() {
    if (!mobileNavToggleBtn) return;
    document.querySelector("body").classList.toggle("mobile-nav-active");
    mobileNavToggleBtn.classList.toggle("bi-list");
    mobileNavToggleBtn.classList.toggle("bi-x");
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener("click", mobileNavToogle);
    mobileNavToggleBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        mobileNavToogle();
      }
    });
  }

  /**
   * Hide mobile nav on link clicks or backdrop click
   */
  document.querySelectorAll("#navmenu a").forEach((navmenu) => {
    navmenu.addEventListener("click", () => {
      if (document.querySelector(".mobile-nav-active")) {
        mobileNavToogle();
      }
    });
  });

  const navMenuEl = document.querySelector("#navmenu");
  if (navMenuEl) {
    navMenuEl.addEventListener("click", (e) => {
      if (e.target === navMenuEl && document.querySelector(".mobile-nav-active")) {
        mobileNavToogle();
      }
    });
  }

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll(".navmenu .toggle-dropdown").forEach((navmenu) => {
    navmenu.addEventListener("click", function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle("active");
      this.parentNode.nextElementSibling.classList.toggle("dropdown-active");
      e.stopImmediatePropagation();
    });
  });

  /**
   * Smooth preloader dismissal
   */
  const preloader = document.querySelector("#preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
      setTimeout(() => preloader.remove(), 450);
    });
  }

  /**
   * Scroll top button
   */
  const scrollTop = document.querySelector(".scroll-top");

  function toggleScrollTop() {
    if (!scrollTop) return;
    window.scrollY > 120
      ? scrollTop.classList.add("active")
      : scrollTop.classList.remove("active");
  }

  if (scrollTop) {
    scrollTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
    window.addEventListener("load", toggleScrollTop);
    document.addEventListener("scroll", toggleScrollTop, { passive: true });
  }

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    if (typeof AOS === "undefined") return;
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      offset: 40,
    });
  }
  window.addEventListener("load", aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector(".typed");
  if (selectTyped && typeof Typed !== "undefined") {
    let typedStrings = selectTyped.getAttribute("data-typed-items");
    if (typedStrings) {
      typedStrings = typedStrings.split(",").map((item) => item.trim());
      new Typed(".typed", {
        strings: typedStrings,
        loop: true,
        typeSpeed: 75,
        backSpeed: 40,
        backDelay: 1800,
      });
    }
  }

  /**
   * Initiate Pure Counter
   */
  if (typeof PureCounter !== "undefined") {
    new PureCounter();
  }

  /**
   * Animate the skills progress bars on reveal
   */
  function animateSkillBars(container) {
    container.querySelectorAll(".progress .progress-bar").forEach((el) => {
      const value = el.getAttribute("aria-valuenow");
      if (value) el.style.width = value + "%";
    });
  }

  document.querySelectorAll(".skills-animation").forEach((item) => {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateSkillBars(item);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(item);
    } else if (typeof Waypoint !== "undefined") {
      new Waypoint({
        element: item,
        offset: "80%",
        handler: function () {
          animateSkillBars(item);
        },
      });
    } else {
      animateSkillBars(item);
    }
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    if (typeof Swiper === "undefined") return;
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      const configEl = swiperElement.querySelector(".swiper-config");
      if (!configEl) return;
      const config = JSON.parse(configEl.innerHTML.trim());

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate glightbox
   */
  if (typeof GLightbox !== "undefined") {
    GLightbox({
      selector: ".glightbox",
      touchNavigation: true,
      loop: true,
    });
  }

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll(".isotope-layout").forEach(function (isotopeItem) {
    const container = isotopeItem.querySelector(".isotope-container");
    if (!container || typeof Isotope === "undefined" || typeof imagesLoaded === "undefined") {
      return;
    }

    const layout = isotopeItem.getAttribute("data-layout") ?? "fitRows";
    const filter = isotopeItem.getAttribute("data-default-filter") ?? "*";
    const sort = isotopeItem.getAttribute("data-sort") ?? "original-order";

    let initIsotope;
    imagesLoaded(container, function () {
      initIsotope = new Isotope(container, {
        itemSelector: ".isotope-item",
        layoutMode: layout,
        filter: filter,
        sortBy: sort,
        percentPosition: true,
      });
    });

    function applyFilter(filterEl) {
      const currentActive = isotopeItem.querySelector(".isotope-filters .filter-active");
      if (currentActive) currentActive.classList.remove("filter-active");
      filterEl.classList.add("filter-active");

      if (initIsotope) {
        initIsotope.arrange({
          filter: filterEl.getAttribute("data-filter"),
        });
      }
      if (typeof AOS !== "undefined") {
        AOS.refresh();
      }
    }

    isotopeItem.querySelectorAll(".isotope-filters li").forEach(function (filterEl) {
      filterEl.addEventListener("click", function () {
        applyFilter(this);
      });
      filterEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          applyFilter(this);
        }
      });
    });
  });

  /**
   * Contact form submission (FormSubmit AJAX)
   */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", sendMessage);
  }

  function sendMessage(e) {
    e.preventDefault();

    const form = document.getElementById("contact-form");
    const submitBtn = document.getElementById("contact-submit-btn");
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const status = document.getElementById("status");

    if (status) {
      status.className = "form-status-loading";
      status.textContent = "Sending your message...";
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
    }

    const formData = new FormData(form);

    // extra config for FormSubmit
    formData.append("_captcha", "false");
    formData.append("_template", "table");
    formData.append("_subject", "New Portfolio Contact Message");

    fetch("https://formsubmit.co/ajax/alonebhayankar@gmail.com", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success === "true") {
          if (status) {
            status.className = "form-status-success";
            status.textContent = `Thanks ${name}! Your message has been sent. I will reply to ${email} soon.`;
          }
          form.reset();
        } else {
          if (status) {
            status.className = "form-status-error";
            status.textContent = "Something went wrong. Please try again or email me directly.";
          }
        }
      })
      .catch(() => {
        if (status) {
          status.className = "form-status-error";
          status.textContent = "Error sending message. Please check your connection and try again.";
        }
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="bi bi-send"></i> Send Message';
        }
      });
  }
})();
