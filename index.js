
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

// Portfolio filter
function filterProjects(cat){
    const items=document.querySelectorAll('.grid-item');
    items.forEach(item=>{ item.style.display=(cat==='all'||item.classList.contains(cat))?'flex':'none'; });
    document.getElementById('portfolio').scrollIntoView({behavior:'smooth', block:'start'});
}

// Smooth scroll
document.querySelectorAll('nav ul li a').forEach(link=>{
    link.addEventListener('click', function(e){
        e.preventDefault();
        const targetID=this.getAttribute('href').substring(1);
        const targetSection=document.getElementById(targetID);
        if(targetSection){ targetSection.scrollIntoView({behavior:'smooth', block:'start'}); document.getElementById("navLinks").classList.remove("show"); }
    });
});
// document.querySelectorAll('section h1 p a').forEach(link=>{
//     link.addEventListener('click', function(e){
//         e.preventDefault();
//         const targetID=this.getAttribute('href').substring(1);
//         const targetSection=document.getElementById(targetID);
//         if(targetSection){ targetSection.scrollIntoView({behavior:'smooth', block:'start'}); document.getElementById("navLinks").classList.remove("show"); }
//     });
// });

// Ripple effect on Portfolio buttons
document.querySelectorAll('.filters button').forEach(btn=>{
    btn.addEventListener('click', function(e){
        const circle = document.createElement("span");
        circle.classList.add("ripple");
        this.appendChild(circle);
        const d = Math.max(this.clientWidth, this.clientHeight);
        circle.style.width = circle.style.height = d + "px";
        const rect = this.getBoundingClientRect();
        circle.style.left = e.clientX - rect.left - d/2 + "px";
        circle.style.top = e.clientY - rect.top - d/2 + "px";

        setTimeout(()=>{circle.remove();},600);
    });
});