AOS.init({duration:1000, once:true});

// Mode clair/sombre
function toggleMode(){
    document.body.classList.toggle("light"); 
    
    const icon = document.getElementById("modeToggle");
    const logo = document.getElementById("navLogo");

    const isLight = document.body.classList.contains("light");

    // Changer l’icône
    icon.textContent = isLight ? "☀" : "☾";

    // Changer le logo
    logo.src = isLight ? "logo_light.png" : "logo_dark.png";
}

// Hamburger menu
function toggleMenu(){
    document.getElementById("navLinks").classList.toggle("show");
}

/* 🔍 RECHERCHE DYNAMIQUE */
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".project-card");

searchInput.addEventListener("keyup", () => {
    let value = searchInput.value.toLowerCase();

    cards.forEach(card => {
        let name = card.getAttribute("data-name").toLowerCase();
        card.classList.toggle("hide", !name.includes(value));
    });
});