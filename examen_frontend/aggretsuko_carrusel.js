let indiceDiapositiva = 0;
const diapositivas = document.querySelectorAll('.carrusel-item');

function mostrarDiapositiva(indice) {
    // para que regrese al incio
    if (indice >= diapositivas.length) {
        indiceDiapositiva = 0;
    } 
    // va a la ultima imagen
    else if (indice < 0) {
        indiceDiapositiva = diapositivas.length - 1;
    } else {
        indiceDiapositiva = indice;
    }

    diapositivas.forEach(slide => slide.classList.remove('activo'));
    
    diapositivas[indiceDiapositiva].classList.add('activo');
}

// los botones
function cambiarDiapositiva(direccion) {
    mostrarDiapositiva(indiceDiapositiva + direccion);
}

