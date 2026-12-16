document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. UPDATE TAHUN FOOTER
    // =====================================

    const yearSpan = document.getElementById("year");

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }


    // =====================================
    // 2. DARK MODE & LIGHT MODE
    // =====================================

    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    // Ambil tema yang tersimpan
    const savedTheme = localStorage.getItem("mateai-theme");

    // Tema default
    const initialTheme = savedTheme || "dark";

    body.setAttribute("data-theme", initialTheme);


    // Fungsi mengubah ikon tema
    function updateThemeIcon() {

        const icon = themeToggle.querySelector("i");

        if (body.getAttribute("data-theme") === "dark") {

            icon.className = "bx bx-sun";

            themeToggle.setAttribute(
                "aria-label",
                "Aktifkan mode terang"
            );

        } else {

            icon.className = "bx bx-moon";

            themeToggle.setAttribute(
                "aria-label",
                "Aktifkan mode gelap"
            );

        }

    }


    // Jalankan ikon pertama kali
    updateThemeIcon();


    // Tombol pergantian tema
    themeToggle.addEventListener("click", () => {

        const currentTheme = body.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        body.setAttribute("data-theme", newTheme);

        localStorage.setItem("mateai-theme", newTheme);

        updateThemeIcon();

    });



    // =====================================
    // 3. HAMBURGER MENU
    // =====================================

    const hamburger = document.getElementById("hamburger");

    const navMenu = document.getElementById("navMenu");


    // Membuka dan menutup menu
    hamburger.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("show");

        hamburger.classList.toggle("active", isOpen);

        hamburger.setAttribute("aria-expanded", isOpen);

        hamburger.querySelector("i").className =
            isOpen ? "bx bx-x" : "bx bx-menu";

    });


    // Menutup menu setelah memilih navigasi
    const navLinks = document.querySelectorAll(".navabout");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");

            hamburger.querySelector("i").className = "bx bx-menu";

        });

    });


    // Menutup menu ketika mengeklik area luar
    document.addEventListener("click", (event) => {

        const clickedInsideNav =
            navMenu.contains(event.target) ||
            hamburger.contains(event.target);

        if (!clickedInsideNav) {

            navMenu.classList.remove("show");

            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");

            hamburger.querySelector("i").className = "bx bx-menu";

        }

    });



    // =====================================
    // 4. NAVBAR SCROLL EFFECT
    // =====================================

    const header = document.querySelector(".hdabout");

    function handleScroll() {

        if (window.scrollY > 20) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();



    // =====================================
    // 5. SCROLL REVEAL
    // =====================================

    const reveals = document.querySelectorAll(".reveal");


    function revealOnScroll() {

        const windowHeight = window.innerHeight;

        const elementVisible = 80;

        reveals.forEach((reveal) => {

            const elementTop =
                reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {

                reveal.classList.add("active");

            }

        });

    }


    revealOnScroll();

    window.addEventListener("scroll", revealOnScroll);


});