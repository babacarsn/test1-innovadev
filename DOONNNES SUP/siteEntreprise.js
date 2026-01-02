AOS.init({duration:1000, once:true});

// Mode clair/sombre
function toggleMode(){
    document.body.classList.toggle("light"); 
    document.getElementById("modeToggle").textContent =
        document.body.classList.contains("light") ? "☀" : "☾";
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
