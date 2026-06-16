/* ==========================================================================
   Archit Spoken English Classes - Core JavaScript Interactions (Multi-page)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  
  /* ==========================================
     1. Sticky Header & Mobile Navigation Menu
     ========================================== */
  const header = document.querySelector(".header");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  // Toggle sticky scroll class on header
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  // Mobile drawer open/close
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
      const isOpen = mobileNav.classList.contains("open");
      // Change toggle icon
      menuToggle.innerHTML = isOpen 
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></svg>`;
    });

    // Close mobile menu when links are clicked
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></svg>`;
      });
    });
  }


  /* ==========================================
     2. Navbar Active Route Highlighting
     ========================================== */
  // Get active file name (e.g. index.html)
  let currentPath = window.location.pathname.split("/").pop();
  if (currentPath === "" || currentPath === "/") {
    currentPath = "index.html";
  }
  
  const allNavLinks = document.querySelectorAll(".nav-link, .mobile-link");
  allNavLinks.forEach(link => {
    const linkHref = link.getAttribute("href");
    if (linkHref) {
      const linkBase = linkHref.split("#")[0]; // ignore hash part
      
      // Match base name
      if (linkBase === currentPath || (currentPath === "index.html" && linkBase === "")) {
        link.style.color = "var(--secondary)";
        link.style.fontWeight = "700";
        // Also highlight mobile links with a small indicator border
        if (link.classList.contains("mobile-link")) {
          link.style.borderLeft = "3px solid var(--accent)";
          link.style.paddingLeft = "8px";
        }
      }
    }
  });


  /* ==========================================
     3. Scroll Reveal Animations (IntersectionObserver)
     ========================================== */
  const revealElements = document.querySelectorAll(".reveal");
  
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }


  /* ==========================================
     4. Testimonials Slider
     ========================================== */
  const testimonials = [
    {
      quote: "Before I joined, I couldn't speak two sentences in English without shivering. After 2 months of intense stage practice and mentoring, I successfully hosted my college's annual function in English in front of 500+ people!",
      author: "Snehal Patil",
      role: "Engineering Student",
      location: "Palus",
      focus: "Confidence & Stage Presence"
    },
    {
      quote: "As a working professional, I had core technical skills but lagged in client communication. Archit Classes taught me logical sentence structuring. I cleared my client round and got my promotion!",
      author: "Amit Shinde",
      role: "Software Developer",
      location: "Sangli",
      focus: "Corporate Communication"
    },
    {
      quote: "The mock interviews conducted here are highly professional. They polished my body posture, corrected my resume errors, and trained me on tough HR questions. I cleared my interview on the first attempt!",
      author: "Priyanka Yadav",
      role: "MBA Graduate",
      location: "Palus",
      focus: "Interview Preparation"
    },
    {
      quote: "The best part about Archit Classes is the lack of traditional boring textbooks. We do active debate drills, stage speeches, and roleplays. Prof. Archit's daily feedback makes you grow rapidly.",
      author: "Rohan Pawar",
      role: "Degree Student",
      location: "Tasgaon",
      focus: "Public Speaking & Fluency"
    }
  ];

  let currentSlide = 0;
  const quoteEl = document.getElementById("testimonialQuote");
  const authorEl = document.getElementById("testimonialAuthor");
  const metaEl = document.getElementById("testimonialMeta");
  const badgeEl = document.getElementById("testimonialFocusBadge");
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");

  function updateTestimonial(index) {
    if (!quoteEl) return;
    
    // Fade out
    quoteEl.style.opacity = 0;
    authorEl.style.opacity = 0;
    metaEl.style.opacity = 0;
    badgeEl.style.opacity = 0;

    setTimeout(() => {
      const data = testimonials[index];
      quoteEl.innerText = `"${data.quote}"`;
      authorEl.innerText = data.author;
      metaEl.innerText = `${data.role} — ${data.location}, MH`;
      badgeEl.innerText = `Focus: ${data.focus}`;

      // Fade in
      quoteEl.style.opacity = 1;
      authorEl.style.opacity = 1;
      metaEl.style.opacity = 1;
      badgeEl.style.opacity = 1;
    }, 250);
  }

  if (quoteEl) {
    // Set transition styles
    [quoteEl, authorEl, metaEl, badgeEl].forEach(el => {
      el.style.transition = "opacity 0.25s ease";
    });

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => {
        currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
        updateTestimonial(currentSlide);
      });

      nextBtn.addEventListener("click", () => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        updateTestimonial(currentSlide);
      });
      
      // Initialize first slide
      updateTestimonial(0);
    }
  }


  /* ==========================================
     5. Gallery Lightbox Modal
     ========================================== */
  const galleryCards = document.querySelectorAll(".gallery-card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  if (galleryCards.length > 0 && lightbox && lightboxImg) {
    galleryCards.forEach(card => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add("open");
          document.body.style.overflow = "hidden"; // Prevent background scroll
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", () => {
        lightbox.classList.remove("open");
        document.body.style.overflow = "";
      });

      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
          lightbox.classList.remove("open");
          document.body.style.overflow = "";
        }
      });
    }
  }


  /* ==========================================
     6. FAQ Accordion Panels
     ========================================== */
  const faqCards = document.querySelectorAll(".faq-card");

  if (faqCards.length > 0) {
    faqCards.forEach(card => {
      const header = card.querySelector(".faq-header");
      const answerWrapper = card.querySelector(".faq-answer-wrapper");

      if (header && answerWrapper) {
        header.addEventListener("click", () => {
          const isOpen = card.classList.contains("open");

          // Close other accordions
          faqCards.forEach(c => {
            c.classList.remove("open");
            const wrapper = c.querySelector(".faq-answer-wrapper");
            if (wrapper) wrapper.style.maxHeight = null;
          });

          // Toggle current accordion
          if (!isOpen) {
            card.classList.add("open");
            answerWrapper.style.maxHeight = answerWrapper.scrollHeight + "px";
          } else {
            card.classList.remove("open");
            answerWrapper.style.maxHeight = null;
          }
        });
      }
    });
  }


  /* ==========================================
     7. Animated Counter Metrics on Scroll
     ========================================== */
  const counterElements = document.querySelectorAll(".counter-value");
  
  if (counterElements.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute("data-target"), 10);
      const duration = 2000; // 2 seconds
      const stepTime = 40;
      const totalSteps = duration / stepTime;
      let currentStep = 0;
      
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / totalSteps;
        const currentValue = Math.floor(target * progress);
        el.innerText = currentValue;
        
        if (currentStep >= totalSteps) {
          clearInterval(timer);
          el.innerText = target;
        }
      }, stepTime);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });

    counterElements.forEach(el => counterObserver.observe(el));
  }


  /* ==========================================
     8. Contact Form Submission & WhatsApp Trigger
     ========================================== */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const successName = document.getElementById("successName");
  const whatsappSubmitBtn = document.getElementById("whatsappSubmit");
  const resetFormBtn = document.getElementById("resetForm");

  // Form input elements
  const inputName = document.getElementById("formName");
  const inputPhone = document.getElementById("formPhone");
  const selectCourse = document.getElementById("formCourse");
  const textareaMessage = document.getElementById("formMessage");

  function getFormData() {
    return {
      name: inputName ? inputName.value.trim() : "",
      phone: inputPhone ? inputPhone.value.trim() : "",
      course: selectCourse ? selectCourse.value : "",
      message: textareaMessage ? textareaMessage.value.trim() : ""
    };
  }

  // Regular form submit validation & processing
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const data = getFormData();
      if (!data.name || !data.phone) {
        alert("Please fill in your Name and Phone Number.");
        return;
      }

      const submitBtn = contactForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Processing...</span>`;

      // Simulate network request (1.5s)
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Hide form, show success message
        contactForm.style.display = "none";
        if (formSuccess) {
          formSuccess.classList.add("active");
          if (successName) successName.innerText = data.name;
        }
      }, 1500);
    });
  }

  // Direct WhatsApp submission
  if (whatsappSubmitBtn) {
    whatsappSubmitBtn.addEventListener("click", () => {
      const data = getFormData();
      if (!data.name || !data.phone) {
        alert("Please fill in your Name and Phone Number before sending.");
        return;
      }

      const text = `Hi Archit Classes, I would like to inquire about courses.\n\n*Name:* ${data.name}\n*Phone:* ${data.phone}\n*Course:* ${data.course}\n*Message:* ${data.message}`;
      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/919876543210?text=${encodedText}`, "_blank");
    });
  }

  // Reset success and form
  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      contactForm.reset();
      contactForm.style.display = "block";
      formSuccess.classList.remove("active");
    });
  }

});
