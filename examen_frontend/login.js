const pestanaIniciar = document.getElementById('pestana-iniciar');
const pestanaRegistrar = document.getElementById('pestana-registrar');
const campoNombre = document.getElementById('campo-nombre');
const botonAccion = document.getElementById('boton-accion');
const formularioAutenticacion = document.getElementById('formulario-autenticacion');

const correoElectronico = document.getElementById('correo-electronico');
const contrasenaUsuario = document.getElementById('contrasena-usuario');

let modoActual = 'login';

// Alternar a la pestaña de Iniciar Sesión
pestanaIniciar.addEventListener('click', () => {
    modoActual = 'login';
    pestanaIniciar.classList.add('activa');
    pestanaRegistrar.classList.remove('activa');
    campoNombre.style.display = 'none';
    botonAccion.textContent = 'Iniciar Sesión';
});

// Alternar a la pestaña de Registrarse
pestanaRegistrar.addEventListener('click', () => {
    modoActual = 'registro';
    pestanaRegistrar.classList.add('activa');
    pestanaIniciar.classList.remove('activa');
    campoNombre.style.display = 'block';
    botonAccion.textContent = 'Registrarse';
});

formularioAutenticacion.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    // Capturamos los valores exactos usando los nombres correctos
    const valorCorreo = correoElectronico.value;
    const valorContrasena = contrasenaUsuario.value;

    if (modoActual === 'login') {
        try {
            const respuesta = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                // Enviamos "email" y "contrasena" exactamente como los lee el server.js
                body: JSON.stringify({ email: valorCorreo, contrasena: valorContrasena })
            });

            const resultado = await respuesta.json();

            if (respuesta.status === 200) {
                alert(`¡Bienvenido de nuevo al blog! `);
                window.location.href = 'index.html'; 
            } else {
                alert(resultado.error || 'Credenciales incorrectas.');
            }
        } catch (error) {
            console.error('Error al conectar con el servidor:', error);
            alert('No se pudo conectar con el servidor backend.');
        }

    } else {
        // registro
        const valorNombre = document.getElementById('nombre-usuario').value;

        try {
            const respuesta = await fetch('http://localhost:3000/registro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre: valorNombre, email: valorCorreo, contrasena: valorContrasena })
            });

            const resultado = await respuesta.json();

            if (respuesta.status === 201) {
                alert('¡Cuenta creada con éxito! Ahora puedes iniciar sesión.');
                pestanaIniciar.click(); // Te cambia de pestaña automáticamente
            } else {
                alert(resultado.error || 'Error al registrar el usuario.');
            }
        } catch (error) {
            console.error('Error al conectar con el servidor:', error);
            alert('No se pudo conectar con el servidor backend.');
        }
    }
});