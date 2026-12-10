document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.querySelector(".hero");
    const tagline = document.querySelector(".tagline");
    const heroImg = document.querySelector(".hero-img");
    const hireBtn = document.getElementById("hireBtn");

    if (tagline) {
        const roles = [
            "A World Class Developer",
            "Creative UI/UX Designer",
            "Frontend Web Specialist"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                tagline.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                tagline.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 45 : 90;

            if (!isDeleting && charIndex === currentRole.length) {
                speed = 1800;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 400;
            }
            setTimeout(typeEffect, speed);
        }
        typeEffect();
    }

    if (heroSection) {
        const colors = ["#7b4397", "#dc2430", "#ff6a00", "#6a11cb", "#ff8a00"];
        for (let i = 0; i < 14; i++) {
            const bubble = document.createElement("span");
            const size = Math.floor(Math.random() * 18) + 8;
            Object.assign(bubble.style, {
                position: "absolute",
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: "50%",
                background: colors[i % colors.length],
                opacity: (Math.random() * 0.25 + 0.1).toFixed(2),
                left: `${Math.random() * 95}%`,
                top: `${Math.random() * 90}%`,
                pointerEvents: "none",
                zIndex: "1",
                transition: "transform 3s ease-in-out"
            });
            heroSection.appendChild(bubble);

            setInterval(() => {
                const moveX = (Math.random() - 0.5) * 40;
                const moveY = (Math.random() - 0.5) * 40;
                bubble.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }, 2500 + i * 200);
        }
    }

    if (heroSection && heroImg) {
        heroImg.style.animation = "none";
        heroImg.style.transition = "transform 0.15s ease-out, filter 0.3s ease";

        heroSection.addEventListener("mousemove", (e) => {
            const rect = heroSection.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const moveX = -x / 25;
            const moveY = -y / 25;
            const rotateY = x / 45;
            const rotateX = -y / 45;

            heroImg.style.transform = `perspective(800px) translate(${moveX}px, ${moveY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
            heroImg.style.filter = "drop-shadow(0 18px 28px rgba(123, 67, 151, 0.35))";
        });

        heroSection.addEventListener("mouseleave", () => {
            heroImg.style.transform = "perspective(800px) translate(0, 0) rotateX(0deg) rotateY(0deg) scale(1)";
            heroImg.style.filter = "none";
        });
    }

    if (hireBtn) {
        hireBtn.style.position = "relative";
        hireBtn.style.overflow = "hidden";

        hireBtn.addEventListener("mousemove", (e) => {
            const rect = hireBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            hireBtn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });

        hireBtn.addEventListener("mouseleave", () => {
            hireBtn.style.transform = "translate(0, 0)";
        });

        hireBtn.addEventListener("click", (e) => {
            e.preventDefault();

            const ripple = document.createElement("span");
            const rect = hireBtn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            Object.assign(ripple.style, {
                position: "absolute",
                width: `${size}px`,
                height: `${size}px`,
                left: `${e.clientX - rect.left - size / 2}px`,
                top: `${e.clientY - rect.top - size / 2}px`,
                background: "rgba(255, 255, 255, 0.5)",
                borderRadius: "50%",
                transform: "scale(0)",
                transition: "transform 0.5s ease-out, opacity 0.5s ease-out",
                pointerEvents: "none"
            });
            hireBtn.appendChild(ripple);

            requestAnimationFrame(() => {
                ripple.style.transform = "scale(2.5)";
                ripple.style.opacity = "0";
            });
            setTimeout(() => ripple.remove(), 500);

            const contactSection = document.getElementById("contact");
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }
});

// navigation bar
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".navbar-header");
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navToggle.classList.toggle("active");
            navMenu.classList.toggle("open");
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            if (targetId && targetId.startsWith("#")) {
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: "smooth" });
                }
            }

            navLinks.forEach((item) => item.classList.remove("active"));
            link.classList.add("active");

            if (navToggle && navMenu) {
                navToggle.classList.remove("active");
                navMenu.classList.remove("open");
            }
        });
    });

    const progressBar = document.createElement("div");
    Object.assign(progressBar.style, {
        position: "fixed",
        top: "0",
        left: "0",
        height: "4px",
        width: "0%",
        background: "linear-gradient(90deg, #ffe259, #ff6a00, #c8287d)",
        zIndex: "2000",
        transition: "width 0.1s ease-out"
    });
    document.body.appendChild(progressBar);

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${scrollPercent}%`;

        if (header) {
            if (scrollTop > 30) {
                header.style.boxShadow = "0 12px 32px rgba(106, 17, 203, 0.42)";
                header.style.backdropFilter = "blur(8px)";
            } else {
                header.style.boxShadow = "0 8px 24px rgba(106, 17, 203, 0.25)";
                header.style.backdropFilter = "none";
            }
        }
    });
});

// footer bar
document.addEventListener("DOMContentLoaded", () => {
    const footerYear = document.getElementById("footerYear");
    const footerEmail = document.querySelector(".footer-email");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    if (footerEmail) {
        footerEmail.addEventListener("click", () => {
            const emailText = footerEmail.textContent.trim();
            if (navigator.clipboard) {
                navigator.clipboard.writeText(emailText).catch(() => {});
            }

            const toast = document.createElement("div");
            toast.textContent = `Copied: ${emailText}`;
            Object.assign(toast.style, {
                position: "fixed",
                bottom: "24px",
                right: "24px",
                background: "#221638",
                color: "#ffe259",
                padding: "10px 18px",
                borderRadius: "50px",
                fontSize: "0.9rem",
                fontWeight: "600",
                boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
                zIndex: "3000"
            });
            document.body.appendChild(toast);

            setTimeout(() => {
                toast.remove();
            }, 2000);
        });
    }
});

//about section code
document.addEventListener("DOMContentLoaded", () => {
    const aboutVisual = document.querySelector(".about-visual");
    const aboutContent = document.querySelector(".about-content");

    if (aboutVisual && aboutContent) {
        [aboutVisual, aboutContent].forEach((el) => {
            el.style.opacity = "0";
            el.style.transform = "translateY(30px)";
            el.style.transition = "opacity 0.7s ease-out, transform 0.7s ease-out";
        });

        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        }, { threshold: 0.2 });

        aboutObserver.observe(aboutVisual);
        aboutObserver.observe(aboutContent);
    }
});
// service section
document.addEventListener("DOMContentLoaded", () => {
    const serviceCards = document.querySelectorAll(".service-card");
    const serviceLinks = document.querySelectorAll(".service-link");

    // Staggered entrance animation on scroll
    if (serviceCards.length > 0) {
        serviceCards.forEach((card, index) => {
            card.style.opacity = "0";
            card.style.transform = "translateY(30px)";
            card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        });

        const serviceObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    serviceObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        serviceCards.forEach((card) => serviceObserver.observe(card));
    }

    // Smooth scroll to footer & show selected service notification
    serviceLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const serviceName = link.getAttribute("data-service") || "Service";
            const contactSection = document.getElementById("contact");

            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }

            const notice = document.createElement("div");
            notice.textContent = `Interested in: ${serviceName} — Contact Trisha below!`;
            Object.assign(notice.style, {
                position: "fixed",
                bottom: "24px",
                right: "24px",
                background: "linear-gradient(90deg, #6a11cb, #c8287d)",
                color: "#ffffff",
                padding: "12px 20px",
                borderRadius: "50px",
                fontSize: "0.9rem",
                fontWeight: "600",
                boxShadow: "0 10px 25px rgba(106, 17, 203, 0.35)",
                zIndex: "3000"
            });
            document.body.appendChild(notice);

            setTimeout(() => notice.remove(), 2600);
        });
    });
});
// Portfolio section
document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".portfolio-card");
    const previewButtons = document.querySelectorAll(".btn-preview");

    const modal = document.getElementById("portfolioModal");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalClose = document.getElementById("modalClose");
    const modalCategory = document.getElementById("modalCategory");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalTools = document.getElementById("modalTools");
    const modalContactBtn = document.getElementById("modalContactBtn");

    // Category filtering
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((item) => item.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            portfolioCards.forEach((card) => {
                const categories = (card.getAttribute("data-category") || "").split(" ");
                if (filterValue === "all" || categories.includes(filterValue)) {
                    card.classList.remove("is-hidden");
                } else {
                    card.classList.add("is-hidden");
                }
            });
        });
    });

    // Open project preview modal
    function closeModal() {
        if (!modal) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    }

    previewButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (!modal) return;
            if (modalCategory) modalCategory.textContent = btn.getAttribute("data-category") || "Project";
            if (modalTitle) modalTitle.textContent = btn.getAttribute("data-title") || "Project Details";
            if (modalDesc) modalDesc.textContent = btn.getAttribute("data-desc") || "";
            if (modalTools) modalTools.textContent = btn.getAttribute("data-tools") || "";

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

    if (modalContactBtn) {
        modalContactBtn.addEventListener("click", (e) => {
            e.preventDefault();
            closeModal();
            const contactSection = document.getElementById("contact");
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
        }
    });
});
// Contact section
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const userName = document.getElementById("userName");
    const userEmail = document.getElementById("userEmail");
    const userMessage = document.getElementById("userMessage");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formStatus = document.getElementById("formStatus");

    const contactEmailBox = document.getElementById("contactEmailBox");
    const contactEmailText = document.getElementById("contactEmailText");

    // Copy email on click
    if (contactEmailBox && contactEmailText) {
        contactEmailBox.addEventListener("click", () => {
            const emailVal = contactEmailText.textContent.trim();
            if (navigator.clipboard) {
                navigator.clipboard.writeText(emailVal).catch(() => {});
            }

            const toast = document.createElement("div");
            toast.textContent = `Copied: ${emailVal}`;
            Object.assign(toast.style, {
                position: "fixed",
                bottom: "24px",
                right: "24px",
                background: "#221638",
                color: "#ffe259",
                padding: "10px 18px",
                borderRadius: "50px",
                fontSize: "0.9rem",
                fontWeight: "600",
                boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
                zIndex: "3000"
            });
            document.body.appendChild(toast);

            setTimeout(() => toast.remove(), 2000);
        });
    }

    // Form validation & submit handler
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            let isValid = true;
            if (nameError) nameError.textContent = "";
            if (emailError) emailError.textContent = "";
            if (messageError) messageError.textContent = "";
            if (formStatus) {
                formStatus.textContent = "";
                formStatus.className = "form-status";
            }

            const nameVal = userName ? userName.value.trim() : "";
            const emailVal = userEmail ? userEmail.value.trim() : "";
            const messageVal = userMessage ? userMessage.value.trim() : "";
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nameVal) {
                if (nameError) nameError.textContent = "Please enter your name.";
                isValid = false;
            }

            if (!emailVal) {
                if (emailError) emailError.textContent = "Please enter your email address.";
                isValid = false;
            } else if (!emailPattern.test(emailVal)) {
                if (emailError) emailError.textContent = "Please enter a valid email address.";
                isValid = false;
            }

            if (!messageVal) {
                if (messageError) messageError.textContent = "Please write a short message.";
                isValid = false;
            }

            if (!isValid) {
                if (formStatus) {
                    formStatus.textContent = "Please fill in the required fields correctly.";
                    formStatus.classList.add("error");
                }
                return;
            }

            if (formStatus) {
                formStatus.textContent = `Thank you, ${nameVal}! Your message is ready—you can also reach out directly at hello@trishadev.com.`;
                formStatus.classList.add("success");
            }

            contactForm.reset();
        });
    }
});
// Gallery Section 
document.addEventListener("DOMContentLoaded", () => {
    const galleryFilterBtns = document.querySelectorAll(".gallery-filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxBackdrop = document.getElementById("lightboxBackdrop");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");

    // Category filtering
    galleryFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            galleryFilterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            galleryItems.forEach((item) => {
                const category = item.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    item.classList.remove("is-hidden");
                } else {
                    item.classList.add("is-hidden");
                }
            });
        });
    });

    // Open Lightbox on item or button click
    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    }

    galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            const title = item.querySelector("h3");
            if (!lightbox || !img || !lightboxImg) return;

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            if (lightboxCaption) {
                lightboxCaption.textContent = title ? title.textContent : img.alt;
            }

            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeLightbox();
        }
    });
});