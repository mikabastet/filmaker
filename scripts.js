document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Animación de Escritura en el Hero ---
    const textToType = "DAVID FOX";
    const typeElement = document.getElementById("typewriter-text");
    
    if (typeElement) {
        let i = 0;
        function typeWriter() {
            if (i < textToType.length) {
                typeElement.innerHTML += textToType.charAt(i);
                i++;
                // Velocidad variable para hacerlo más humano
                setTimeout(typeWriter, Math.random() * 100 + 100);
            }
        }
        // Iniciar con un ligero retraso para que cargue la página
        setTimeout(typeWriter, 500);
    }

    // --- 2. Scroll Reveal Animations ---
    // Configuración del Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15 // El elemento se revela cuando el 15% es visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Opcional: dejar de observar una vez que aparece para mejorar rendimiento
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleccionar todos los elementos con la clase 'reveal'
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        observer.observe(el);
    });

});