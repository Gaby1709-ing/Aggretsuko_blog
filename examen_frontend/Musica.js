//  para controlar el audio
let audioActual = null;
let botonActual = null;

function inicializarReproductor() {
    const filasCanciones = document.querySelectorAll('.fila-cancion');

    filasCanciones.forEach(fila => {
        const botonPlay = fila.querySelector('.boton-reproducir-musica');
        const rutaAudio = fila.getAttribute('data-src');

        botonPlay.addEventListener('click', (e) => {
            e.stopPropagation(); 

            // 1. pausa
            if (audioActual && audioActual.src.includes(rutaAudio)) {
                if (audioActual.paused) {
                    audioActual.play();
                    actualizarIconoBoton(botonPlay, true);
                } else {
                    audioActual.pause();
                    actualizarIconoBoton(botonPlay, false);
                }
                return;
            }

            // 2. Si había otra canción sonando se detieene
            if (audioActual) {
                audioActual.pause();
                if (botonActual) {
                    actualizarIconoBoton(botonActual, false);
                    botonActual.closest('.fila-cancion').classList.remove('sonando');
                }
            }

            // 3.  reproducir si le doy clic a otro
            audioActual = new Audio(rutaAudio);
            botonActual = botonPlay;

            audioActual.play().then(() => {
                actualizarIconoBoton(botonPlay, true);
                fila.classList.add('sonando');
            }).catch(error => {
                console.error("No se pudo reproducir el archivo de audio. Verifica la ruta:", error);
                alert("Inserta un archivo de música válido en la ruta: " + rutaAudio);
            });

            audioActual.addEventListener('ended', () => {
                actualizarIconoBoton(botonPlay, false);
                fila.classList.remove('sonando');
                audioActual = null;
                botonActual = null;
            });
        });
    });
}

function actualizarIconoBoton(boton, estaReproduciendo) {
    const icono = boton.querySelector('i');
    if (estaReproduciendo) {
        icono.className = 'fa-solid fa-pause';
    } else {
        icono.className = 'fa-solid fa-play';
    }
}

document.addEventListener("DOMContentLoaded", () => {
    inicializarReproductor();
});