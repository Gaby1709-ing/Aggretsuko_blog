document.addEventListener("DOMContentLoaded", () => {
    const enlaces = document.querySelectorAll('.nav-item');
    const urlActual = window.location.pathname.split("/").pop();

    enlaces.forEach(enlace => {
        // Obtenemos el nombre del archivo del href
        const href = enlace.getAttribute('href');

        // Si la URL actual coincide con el href, le ponemos la clase active
        if (urlActual === href || (urlActual === "" && href === "aggretsuko.html")) {
            enlace.classList.add('active');
        } else {
            enlace.classList.remove('active');
        }
    });
});