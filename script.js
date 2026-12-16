document.addEventListener("DOMContentLoaded", () => {
    
    // =========================================================================
    // 1. EFEK MENGETIK OTOMATIS (TYPEWRITER EFFECT) PADA JUDUL HERO
    // =========================================================================
    const heroTitle = document.querySelector(".hero-text h1");
    if (heroTitle) {
        const originalText = heroTitle.textContent.trim();
        heroTitle.textContent = ""; // Kosongkan teks awal
        let charIndex = 0;

        function typeWriter() {
            if (charIndex < originalText.length) {
                heroTitle.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 40); // Kecepatan ketik (ms)
            }
        }
        // Mulai animasi setelah jeda 300ms
        setTimeout(typeWriter, 300);
    }

    // =========================================================================
    // 6. NAVBAR STICKY SHADOW & AUTO-CLOSE MENU MOBILE SAAT LINK DIKLIK
    // =========================================================================
    const header = document.querySelector(".header-utama");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelectorAll(".nav-menu a, .hero-buttons a");

    window.addEventListener("scroll", () => {
        if (header) {
            if (window.scrollY > 30) {
                header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.08)";
            } else {
                header.style.boxShadow = "none";
            }
        }
    });

    // Tutup hamburger menu otomatis saat link diklik di layar HP & Smooth Scroll
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            if (menuToggle) menuToggle.checked = false;

            const href = link.getAttribute("href");
            if (href && href.startsWith("#") && href.length > 1) {
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    e.preventDefault();
                    targetSection.scrollIntoView({ behavior: "smooth" });
                }
            }
        });
    });

    // =========================================================================
    // 7. TOMBOL MELAYANG "KEMBALI KE ATAS" (BACK TO TOP)
    // =========================================================================
    const backToTopBtn = document.createElement("button");
    backToTopBtn.innerHTML = "↑";
    backToTopBtn.title = "Kembali ke atas";
    Object.assign(backToTopBtn.style, {
        position: "fixed",
        bottom: "24px",
        right: "24px",
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        border: "none",
        fontSize: "20px",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(37, 99, 235, 0.4)",
        display: "none",
        zIndex: "999",
        transition: "transform 0.2s ease"
    });

    document.body.appendChild(backToTopBtn);

    window.addEventListener("scroll", () => {
        backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    // =========================================================================
    // 8. FITUR GELAP / TERANG (DARK / LIGHT MODE) + SIMPAN KE LOCALSTORAGE
    // =========================================================================
    const navbarContainer = document.querySelector(".navbar-container");
    const menuToggleEl = document.getElementById("menu-toggle");

    const sunIcon = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
    `;

    const moonIcon = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
    `;

    if (navbarContainer) {
        const themeBtn = document.createElement("button");
        themeBtn.type = "button";
        themeBtn.className = "theme-toggle-btn";
        themeBtn.setAttribute("aria-label", "Ganti Mode Gelap atau Terang");

        // Tempatkan tombol tepat sebelum #menu-toggle (atau di akhir navbar)
        if (menuToggleEl) {
            navbarContainer.insertBefore(themeBtn, menuToggleEl);
        } else {
            navbarContainer.appendChild(themeBtn);
        }

        function terapkanTema(isDark) {
            document.body.classList.toggle("dark-mode", isDark);
            themeBtn.innerHTML = isDark ? sunIcon : moonIcon;
            themeBtn.title = isDark ? "Ubah ke Mode Terang" : "Ubah ke Mode Gelap";
        }

        // Cek preferensi tersimpan atau preferensi sistem perangkat
        const savedTheme = localStorage.getItem("mateai-theme");
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;

        terapkanTema(initialDark);

        themeBtn.addEventListener("click", () => {
            const isCurrentlyDark = document.body.classList.contains("dark-mode");
            const nextDark = !isCurrentlyDark;
            terapkanTema(nextDark);
            localStorage.setItem("mateai-theme", nextDark ? "dark" : "light");
        });
    }
});