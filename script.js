/* ==========================================================
   C-FLOW AUTOMATION
   script.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       MOBILE MENU
    ========================================== */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                const icon = menuBtn.querySelector("i");
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            });

        });

    }

    /* ==========================================
       SMOOTH SCROLL
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    /* ==========================================
       SCROLL REVEAL
    ========================================== */

    const revealElements = document.querySelectorAll(
        ".service-card, .profile-card, .about-content, .contact-form, .schedule-card, .section-title"
    );

    revealElements.forEach(el => el.classList.add("fade-up"));

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => observer.observe(el));

    /* ==========================================
       ACTIVE NAVIGATION
    ========================================== */

    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a");

    function activateNav() {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active-link");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active-link");

            }

        });

    }

    window.addEventListener("scroll", activateNav);

    /* ==========================================
       STICKY HEADER EFFECT
    ========================================== */

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.background = "rgba(10,20,35,.92)";
            header.style.boxShadow = "0 8px 25px rgba(0,0,0,.18)";

        } else {

            header.style.background = "rgba(20,30,48,.72)";
            header.style.boxShadow = "none";

        }

    });

    /* ==========================================
       CONTACT FORM
    ========================================== */

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = form.querySelector('input[type="text"]');
            const email = form.querySelector('input[type="email"]');
            const message = form.querySelector("textarea");

            if (
                name.value.trim() === "" ||
                email.value.trim() === "" ||
                message.value.trim() === ""
            ) {

                alert("Please complete all required fields.");

                return;

            }

            alert(
                "Thank you! Your inquiry has been received. C-Flow Automation will get back to you shortly."
            );

            form.reset();

        });

    }

    /* ==========================================
       HERO CARD PARALLAX
    ========================================== */

    const heroCard = document.querySelector(".dashboard-card");

    if (heroCard) {

        window.addEventListener("mousemove", (e) => {

            const x = (window.innerWidth / 2 - e.clientX) / 60;
            const y = (window.innerHeight / 2 - e.clientY) / 60;

            heroCard.style.transform =
                `rotateY(${x}deg) rotateX(${-y}deg)`;

        });

        window.addEventListener("mouseleave", () => {

            heroCard.style.transform = "rotateX(0) rotateY(0)";

        });

    }

    /* ==========================================
       SERVICE CARD HOVER
    ========================================== */

    document.querySelectorAll(".service-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

    /* ==========================================
       TYPEWRITER EFFECT
    ========================================== */

    const heading = document.querySelector(".hero-content h1");

    if (heading) {

        const originalHTML = heading.innerHTML;

        const text = heading.textContent;

        heading.innerHTML = "";

        let i = 0;

        function typeWriter() {

            if (i < text.length) {

                heading.textContent += text.charAt(i);

                i++;

                setTimeout(typeWriter, 18);

            } else {

                heading.innerHTML = originalHTML;

            }

        }

        setTimeout(typeWriter, 500);

    }

    /* ==========================================
       BUTTON RIPPLE
    ========================================== */

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            const rect = this.getBoundingClientRect();

            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;

            ripple.classList.add("ripple");

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });

});