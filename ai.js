// =============================================
// DATA DIREKTORI AI
// =============================================
const aiData = [
    {
        name: "Quizizz AI",
        category: "Soal",
        image: "img/quizizz.jpg",
        url: "https://quizizz.com",
        desc: "Membuat kuis, soal latihan, dan kuis interaktif secara otomatis dari teks atau dokumen PDF.",
        prompt: "Buatkan 10 soal pilihan ganda tentang [Topik Pelajaran] untuk siswa kelas [Jenjang Kelas] lengkap dengan kunci jawaban dan pembahasan singkat untuk setiap soal."
    },
    {
        name: "MagicSchool AI",
        category: "Materi",
        image: "img/magicschool.jpg",
        url: "https://www.magicschool.ai",
        desc: "Platform AI lengkap untuk guru: buat RPP/Modul Ajar, materi ajar, penyesuaian tingkat teks, dan rubrik penilaian.",
        prompt: "Buatkan RPP / Modul Ajar Kurikulum Merdeka untuk mata pelajaran [Mapel] topik [Topik] durasi 2x45 menit, mencakup tujuan pembelajaran, kegiatan inti, dan asesmen."
    },
    {
        name: "Gamma App",
        category: "Presentasi",
        image: "img/gamma.jpg",
        url: "https://gamma.app",
        desc: "Membuat slide presentasi pembelajaran yang estetis dan interaktif hanya dari perintah teks (prompt).",
        prompt: "Buat presentasi 8 slide tentang [Topik Materi] dengan gaya bahasa yang menarik untuk siswa SMK/SMA, sertakan poin-poin penting dan contoh penerapan di dunia nyata."
    }
];

// =============================================
// AMBIL ELEMEN HALAMAN
// =============================================
const hamburgerBtn = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");
const navbar = document.getElementById("navbar");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");
const themeLabel = themeToggle?.querySelector(".theme-label");

const aiContainer = document.getElementById("aiContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".cardguru");

const promptModal = document.getElementById("promptModal");
const modalTitle = document.getElementById("modalTitle");
const modalPromptText = document.getElementById("modalPromptText");
const modalVisitLink = document.getElementById("modalVisitLink");
const closeModalBtn = document.getElementById("closeModal");
const copyPromptBtn = document.getElementById("copyPromptBtn");
const copyStatus = document.getElementById("copyStatus");

let activeCategory = "Semua";
let lastFocusedElement = null;


// =============================================
// 1. NAVBAR / MENU MOBILE
// =============================================

function closeMobileMenu() {
    if (!hamburgerBtn || !navMenu) return;

    hamburgerBtn.classList.remove("active");
    navMenu.classList.remove("open");

    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "Buka menu navigasi");
}

hamburgerBtn?.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    hamburgerBtn.classList.toggle("active", isOpen);

    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));

    hamburgerBtn.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );

});

// Tutup menu ketika link diklik
navMenu?.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});

// Tutup menu ketika pengguna mengklik area luar
document.addEventListener("click", event => {

    if (
        navMenu?.classList.contains("open") &&
        !navMenu.contains(event.target) &&
        !hamburgerBtn?.contains(event.target)
    ) {
        closeMobileMenu();
    }

});

// Tutup menu ketika layar kembali ke desktop
window.addEventListener("resize", () => {

    if (window.innerWidth > 820) {
        closeMobileMenu();
    }

});


// =============================================
// 2. EFEK NAVBAR SAAT SCROLL
// =============================================

function updateNavbar() {

    navbar?.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


// =============================================
// 3. MODE GELAP DAN TERANG
// =============================================

function applyTheme(theme) {

    const selectedTheme = theme === "light" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        selectedTheme
    );

    // Mengubah ikon
    if (themeIcon) {

        themeIcon.textContent =
            selectedTheme === "dark" ? "☀️" : "🌙";

    }

    // Mengubah tulisan tombol
    if (themeLabel) {

        themeLabel.textContent =
            selectedTheme === "dark" ? "Terang" : "Gelap";

    }

    // Mengubah keterangan aksesibilitas
    themeToggle?.setAttribute(
        "aria-label",
        selectedTheme === "dark"
            ? "Aktifkan mode terang"
            : "Aktifkan mode gelap"
    );

    // Mengubah warna browser
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        selectedTheme === "dark" ? "#0f172a" : "#f4f7fb"
    );

}


// Mengambil tema yang tersimpan
let savedTheme = "dark";

try {

    savedTheme = localStorage.getItem("mateai-theme") || "dark";

} catch (error) {

    console.warn("Penyimpanan tema tidak tersedia.");

}

applyTheme(savedTheme);


// Tombol pergantian tema
themeToggle?.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    // Simpan pilihan pengguna
    try {

        localStorage.setItem("mateai-theme", nextTheme);

    } catch (error) {

        console.warn("Tema tidak dapat disimpan.");

    }

});


// =============================================
// 4. MENAMPILKAN KARTU AI
// =============================================

function renderCards(cards) {

    if (!aiContainer) return;

    aiContainer.replaceChildren();

    // Jika hasil pencarian kosong
    if (cards.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-state";

        emptyMessage.textContent =
            "Tidak ada AI yang cocok dengan pencarian Anda.";

        aiContainer.appendChild(emptyMessage);

        return;

    }

    cards.forEach(item => {

        const card = document.createElement("article");

        card.className = "ai-card";


        // Bagian gambar
        const imageWrapper = document.createElement("div");

        imageWrapper.className = "card-image-wrapper";

        const image = document.createElement("img");

        image.src = item.image;

        image.alt = `Logo ${item.name}`;

        image.loading = "lazy";

        // Gambar cadangan jika gambar utama tidak ditemukan
        image.onerror = () => {

            image.onerror = null;

            image.src =
                `https://placehold.co/600x320/1e293b/f59e0b?text=${encodeURIComponent(item.name)}`;

        };


        // Badge kategori
        const badge = document.createElement("span");

        badge.className = "badge";

        badge.textContent = item.category;

        imageWrapper.append(image, badge);


        // Bagian isi kartu
        const body = document.createElement("div");

        body.className = "card-body";

        const title = document.createElement("h3");

        title.textContent = item.name;

        const description = document.createElement("p");

        description.textContent = item.desc;


        // Bagian tombol
        const actions = document.createElement("div");

        actions.className = "card-actions";


        // Tombol prompt
        const promptButton = document.createElement("button");

        promptButton.type = "button";

        promptButton.className = "btn-prompt";

        promptButton.textContent = "✨ Prompt Template";

        promptButton.addEventListener("click", () => {

            openPromptModal(item.name);

        });


        // Tombol kunjungi AI
        const visitLink = document.createElement("a");

        visitLink.className = "btn-link";

        visitLink.href = item.url;

        visitLink.target = "_blank";

        visitLink.rel = "noopener noreferrer";

        visitLink.textContent = "Buka AI ↗";


        actions.append(promptButton, visitLink);

        body.append(title, description, actions);

        card.append(imageWrapper, body);

        aiContainer.appendChild(card);

    });

}


// =============================================
// 5. FILTER KATEGORI DAN PENCARIAN
// =============================================

// Memperbarui tombol kategori aktif
function updateActiveCategoryButtons() {

    categoryButtons.forEach(button => {

        const isActive =
            button.dataset.category === activeCategory;

        button.classList.toggle("active-card", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

}


// Fungsi pencarian dan filter
function filterAndRender() {

    const keyword = (
        searchInput?.value || ""
    ).trim().toLocaleLowerCase("id");

    const filtered = aiData.filter(item => {

        const matchesCategory =
            activeCategory === "Semua" ||
            item.category === activeCategory;

        const searchableText = `
            ${item.name}
            ${item.desc}
            ${item.category}
        `.toLocaleLowerCase("id");

        return (
            matchesCategory &&
            searchableText.includes(keyword)
        );

    });

    renderCards(filtered);

}


// Klik kategori
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.category || "Semua";

        updateActiveCategoryButtons();

        filterAndRender();

    });

});


// Pencarian langsung
searchInput?.addEventListener("input", () => {

    filterAndRender();

});


// =============================================
// 6. MODAL PROMPT TEMPLATE
// =============================================

function openPromptModal(aiName) {

    const selectedAI = aiData.find(
        item => item.name === aiName
    );

    if (!selectedAI || !promptModal) return;

    lastFocusedElement = document.activeElement;

    modalTitle.textContent =
        `Prompt Template: ${selectedAI.name}`;

    modalPromptText.textContent =
        selectedAI.prompt;

    modalVisitLink.href =
        selectedAI.url;

    copyStatus.textContent = "";

    copyPromptBtn.textContent =
        "Salin Prompt";


    // Tampilkan modal
    promptModal.classList.add("show");

    promptModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow = "hidden";

    closeModalBtn?.focus();

}


// Fungsi menutup modal
function closePromptModal() {

    if (!promptModal) return;

    promptModal.classList.remove("show");

    promptModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

    copyStatus.textContent = "";

    lastFocusedElement?.focus();

}


// Tombol tutup modal
closeModalBtn?.addEventListener("click", () => {

    closePromptModal();

});


// Klik area luar modal
promptModal?.addEventListener("click", event => {

    if (event.target === promptModal) {

        closePromptModal();

    }

});


// Tombol Escape
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (promptModal?.classList.contains("show")) {

            closePromptModal();

        }

        closeMobileMenu();

    }

});


// =============================================
// 7. FITUR SALIN PROMPT
// =============================================

async function copyPrompt() {

    const textToCopy =
        modalPromptText?.textContent || "";

    if (!textToCopy) return;

    try {

        // Menggunakan Clipboard API
        if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(textToCopy);

        } else {

            // Alternatif untuk browser yang tidak mendukung Clipboard API
            const temporaryTextArea =
                document.createElement("textarea");

            temporaryTextArea.value = textToCopy;

            temporaryTextArea.style.position = "fixed";

            temporaryTextArea.style.opacity = "0";

            document.body.appendChild(temporaryTextArea);

            temporaryTextArea.select();

            const copied =
                document.execCommand("copy");

            temporaryTextArea.remove();

            if (!copied) {

                throw new Error("Penyalinan tidak berhasil");

            }

        }


        // Berhasil disalin
        copyPromptBtn.textContent = "✔ Tersalin!";

        copyStatus.textContent =
            "Prompt berhasil disalin.";

    } catch (error) {

        copyStatus.textContent =
            "Browser tidak mengizinkan penyalinan otomatis. Silakan pilih dan salin teks prompt secara manual.";

    }

}


copyPromptBtn?.addEventListener("click", copyPrompt);


// =============================================
// 8. TAMPILKAN SEMUA AI SAAT HALAMAN DIBUKA
// =============================================

updateActiveCategoryButtons();

renderCards(aiData);