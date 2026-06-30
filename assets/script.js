// ===============================
// TEMA (DARK / LIGHT)
// ===============================
const body = document.body;
const themeToggle = document.getElementById("themeToggleHeader");
const themeIcon = document.getElementById("themeIcon");

function setTheme(isDark) {
    if (isDark) {
        body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
        if (themeIcon) themeIcon.classList.replace("fa-moon", "fa-sun");
    } else {
        body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
        if (themeIcon) themeIcon.classList.replace("fa-sun", "fa-moon");
    }
}

// carregar tema salvo
(function initTheme() {
    const savedTheme = localStorage.getItem("theme");
    setTheme(savedTheme === "dark");
})();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = !body.classList.contains("dark-mode");
        setTheme(isDark);
    });
}


// ===============================
    // 🌍 LANGUAGE SYSTEM
    // ===============================

    let currentLang = "pt";

    function setLanguage(lang) {
        currentLang = lang;

        const elements = document.querySelectorAll("[data-pt][data-en]");

        elements.forEach(el => {
            const pt = el.getAttribute("data-pt");
            const en = el.getAttribute("data-en");

            const useHTML = pt.includes("<") || en.includes("<");

            el[useHTML ? "innerHTML" : "textContent"] = lang === "en" ? en : pt;
        });


        // ===============================
        // 📄 CV BUTTON (CORRIGIDO)
        // ===============================

        const cvBtn = document.getElementById("downloadCV");

        if (cvBtn) {
            const ptFile = "assets/about/Amanda Soares Curriculo PT.pdf";
            const enFile = "assets/about/Amanda Soares Resume EN.pdf";

            if (lang === "en") {
                cvBtn.href = enFile;
                cvBtn.textContent = cvBtn.getAttribute("data-en");
            } else {
                cvBtn.href = ptFile;
                cvBtn.textContent = cvBtn.getAttribute("data-pt");
            }
        }


        // botão EN/PT
        const langText = document.getElementById("langTextHeader");
        if (langText) {
            langText.textContent = lang === "en" ? "PT" : "EN";
        }

        localStorage.setItem("lang", lang);
    }

    function toggleLanguage() {
        setLanguage(currentLang === "pt" ? "en" : "pt");
    }


    // ===============================
    // 🔘 INIT LANGUAGE
    // ===============================

    const savedLang = localStorage.getItem("lang") || "pt";
    setLanguage(savedLang);

    const langBtn = document.getElementById("langToggleHeader");

    if (langBtn) {
        langBtn.addEventListener("click", toggleLanguage);
    }




// ===============================
// HEADER SHADOW AO SCROLL
// ===============================
const header = document.querySelector(".resume-header");

window.addEventListener("scroll", () => {
    if (!header) return;

    if (window.scrollY > 10) {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "none";
    }
});
